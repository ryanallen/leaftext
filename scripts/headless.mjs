// The one headless browser every script here drives: where a browser lives, how one is started with its debugging port open, and the client that talks to it.
//
// Edge or Chrome over its own debugging port, no package added. Every script that photographs or drives a page reads this, because the list of where a browser lives and the focus emulation that keeps a headless page awake are each one forgotten line away from a picture of a page that never drew.
//
// The site's deploy runs `site-thumbnails.mjs` on a Linux runner, so this crosses to the public side with it and imports nothing private.

import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

/** Where a browser lives on each platform, most likely first: Windows, then a Mac, then the Linux runner the site is published from. */
export const BROWSERS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

/** The browser to drive, or nothing where the machine has none. */
export function findBrowser() {
  return BROWSERS.find((path) => {
    try {
      return existsSync(path);
    } catch {
      return false;
    }
  });
}

/**
 * A headless browser opened on `url` with its debugging port attached: `send` speaks the protocol, `evaluate` runs an expression in the page and answers what it came to, `profile` is the browser's own throwaway folder, `close` ends the browser and deletes it.
 *
 * The page comes back with `url` loaded. A browser started on an address lists that address before the tab's empty starting page is replaced, so a reading taken at once read `about:blank` about one time in a hundred; so it starts on `about:blank` and navigates once attached, waiting up to thirty seconds for the document to load.
 *
 * Focus emulation is turned on before anything is handed back. A headless page hides itself five to nine seconds in, and a hidden page runs no animation frame — which is where the front end does every bit of its placing, so a click lands, the address is written, and the reader never moves while every step says it worked. It is the one call measured to hold it awake past twenty seconds; `Page.bringToFront` and the two occlusion flags were all tried and none of them does.
 */
export async function openHeadless(url, { width = 1600, height = 1000, browser = findBrowser() } = {}) {
  if (!browser) throw new Error('no Edge or Chrome on this machine');
  const profile = mkdtempSync(join(tmpdir(), 'leaf-drive-'));
  const child = execFile(browser, [
    '--headless=new',
    // Edge otherwise starts again as a second process and the one launched here exits at once.
    '--edge-skip-compat-layer-relaunch',
    '--disable-gpu',
    '--hide-scrollbars',
    // Ubuntu refuses the sandbox the unprivileged user namespaces it needs, and the only pages this ever opens are the site's own.
    ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
    // Any free port, which the browser writes into its own profile. A port of our choosing is still held for a moment by the browser closed just before this one, and the next never opens.
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`,
    'about:blank',
  ]);

  let address = null;
  for (let attempt = 0; attempt < 60 && !address; attempt += 1) {
    try {
      const [port] = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n');
      const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      address = pages.find((entry) => entry.type === 'page' && entry.webSocketDebuggerUrl)?.webSocketDebuggerUrl ?? null;
    } catch {
      // not up yet
    }
    if (!address) await new Promise((done) => setTimeout(done, 250));
  }
  const close = () => {
    child.kill();
    // The browser holds its profile for about a tenth of a second after it is ended, and Node's own `maxRetries` does not try again on the refusal Windows gives. Callers do not wait on this, so the wait is in here.
    const pause = new Int32Array(new SharedArrayBuffer(4));
    for (const until = Date.now() + 5000; ; Atomics.wait(pause, 0, 0, 50)) {
      try {
        rmSync(profile, { recursive: true, force: true });
        break;
      } catch {
        if (Date.now() > until) break;
      }
    }
  };
  if (!address) {
    close();
    throw new Error('the browser never opened its debugging port');
  }

  const socket = new WebSocket(address);
  await new Promise((done, fail) => {
    socket.onopen = done;
    socket.onerror = () => fail(new Error('could not attach to the page'));
  });

  let nextId = 0;
  const waiting = new Map();
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    const held = waiting.get(message.id);
    if (!held) return;
    waiting.delete(message.id);
    message.error ? held.fail(new Error(message.error.message)) : held.done(message.result);
  };

  const send = (method, params = {}) => {
    const id = (nextId += 1);
    return new Promise((done, fail) => {
      waiting.set(id, { done, fail });
      socket.send(JSON.stringify({ id, method, params }));
    });
  };

  const evaluate = async (expression) => {
    const answer = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (answer.exceptionDetails) throw new Error(answer.exceptionDetails.text);
    return answer.result.value;
  };

  await send('Emulation.setFocusEmulationEnabled', { enabled: true });

  if (url !== 'about:blank') {
    const went = await send('Page.navigate', { url });
    if (went.errorText) {
      socket.close();
      close();
      throw new Error(`the page did not open: ${went.errorText}`);
    }
    let loaded = false;
    for (const began = Date.now(); !loaded && Date.now() - began < 30000; ) {
      // An evaluate landing while the document is replaced throws, which is the same answer as not loaded yet.
      loaded = await evaluate(`location.href !== 'about:blank' && document.readyState === 'complete'`).catch(() => false);
      if (!loaded) await new Promise((done) => setTimeout(done, 25));
    }
    if (!loaded) {
      socket.close();
      close();
      throw new Error('the page never finished loading');
    }
  }

  return {
    send,
    evaluate,
    profile,
    close: () => {
      socket.close();
      close();
    },
  };
}
