// The bake and the browser both lay out the renderer’s README.
/** The README heading the hero is drawn from. */
export const HERO_ID = 'claude-meet-codex';

/** The README heading the comparison is drawn under. */
export const COMPARE_ID = 'how-leaftext-compares';

/** The heading above the three feature descriptions. */
export const PRINCIPLES_ID = 'working-together';

/** The README heading the running-in-your-browser panel is read from: one paragraph saying the whole app opens in the tab. */
export const RUNNING_ID = 'running-in-your-browser';

/** The README heading every feature is listed under as an app, Equin's apps grid in Leaftext's words: a line, then `[Name](page) — one line` items. */
export const APPS_ID = 'everything-in-it';

/** A book to open in the app from the panel: Malory, with its glossary beside it. */
export const SAMPLE_BOOK = 'docs/08-examples/le-morte-darthur/le-morte-darthur.epub';

/** The README heading the install line is read from. */
export const INSTALL_ID = 'install-it';

/** Where the recorded clips and their posters are published: `<clip>.webm` and `<clip>.jpg`, written by `scripts/record-site-demo.mjs`. */
export const DEMO_DIR = 'imgs/demos';

/** The six cards, in order — the harness, the bot, then the reader, on the owner's word of 14 November 2026, 4:30pm: the README section each is read from and titled by, the clip that shows it, what that clip shows in words, the documentation page that tells the rest, and whether it is a featured card that spans the grid with its clip beside its words. */
export const FRONT_CARDS = [
  {
    section: 'run-your-agents-as-a-team',
    clip: 'agents',
    featured: true,
    shows: 'A Claude Code console answering another agent that asked it, over the intercom between consoles, how to make a README easy to scan',
    more: 'docs/01-features/10-agents.md',
  },
  {
    section: 'your-own-bot',
    clip: 'wisp',
    shows: 'The wisp asked in its chat what is still open on a plan, and listing the two items left',
    more: 'docs/01-features/05-settings.md#your-wisp',
  },
  {
    section: 'read-your-files',
    clip: 'read',
    shows: 'Leaftext opening a Markdown page, a sitemap, a saved email, a JSON file and a TOML file, each drawn as a page to read',
    more: 'docs/01-features/01-rendering.md',
  },
  {
    section: 'write-where-you-read',
    clip: 'edit',
    shows: 'A sentence being typed straight into the rendered page of a note',
    more: 'docs/01-features/07-editing.md',
  },
  {
    section: 'keep-a-library',
    clip: 'library',
    shows: 'The documentation index opening into the graph of how its pages link',
    more: 'docs/01-features/03-library.md',
  },
  {
    section: 'your-thoughts-stay-yours',
    clip: 'own',
    featured: true,
    shows: 'One page drawn in six themes in turn, the file never leaving the machine',
    more: 'docs/01-introduction.md',
  },
];

/** The clip in the hero, beside its words: the product is the picture. It shows the whole window, a page read beside a console whose agent asks another over the intercom. */
export const HERO_CLIP = 'hero-agents';
export const HERO_SHOWS =
  'The Leaftext window with the README open beside a Claude Code console that asks the agent in another console, over the intercom, what makes a README easy to scan, and quotes its answer';

/** The class the laid-out page carries, which is how a reader tells it from a README drawn plain. */
export const FRONT_LAYOUT_CLASS = 'front-layout';

/** The Previous and Next strip the renderer leaves waiting at a document's foot, which the page fills once it is drawn. */
const PAGER = /<nav class="docs-pager[\s\S]*?<\/nav>/;

/** A drawn document without the article around it and without its Previous and Next strip, and that strip on its own. */
function inner(html) {
  const pager = PAGER.exec(html);
  const body = html
    .replace(PAGER, '')
    .replace(/^\s*<article\b[^>]*>/, '')
    .replace(/<\/article>\s*$/, '');
  return { body, pager: pager ? pager[0] : '' };
}

/** The drawn README cut at every `h2`: the part above the first one, then each section by its id. */
function sections(body) {
  const found = new Map();
  const starts = [...body.matchAll(/<h2 id="([^"]*)"[^>]*>/g)];
  found.set('', body.slice(0, starts.length ? starts[0].index : body.length));
  starts.forEach((start, at) => found.set(start[1], body.slice(start.index, at + 1 < starts.length ? starts[at + 1].index : body.length)));
  return found;
}

/** The section a heading id names, refused where the README no longer carries it so a renamed heading stops the publish rather than dropping a card in silence. */
function sectionOf(all, id) {
  const found = all.get(id);
  if (!found) throw new Error(`the README has no section with the id "${id}" for the front page to lay out`);
  return found;
}

/** Every top-level paragraph in a stretch of HTML, with whatever attributes the page drawing it put on it. */
const paragraphs = (html) => html.match(/<p(?:\s[^>]*)?>[\s\S]*?<\/p>/g) || [];

export const INSTALL_GUIDE = 'docs/02-installation.md';
export const APP_DEMO = 'docs/03-quickstart.md';
const icons = [
  '<svg viewBox="0 0 20 20"><path d="M1 1h8.45v8.45H1zM10.55 1H19v8.45h-8.45zM1 10.55h8.45V19H1zM10.55 10.55H19V19h-8.45z"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M17 1c0 2.4-2 5-4.8 5.1C12 3.7 14 1.3 17 1ZM19.5 12.7c0 2 1.1 3.4 3 4.3-1.2 3.4-3.2 6-5.1 6-1.6 0-2.4-1-4.5-1-2 0-3 1-4.5 1C6 23 2 17.3 2 12.7 2 9 4.3 6.5 7.6 6.5c2 0 3.3 1.1 4.6 1.1 1.4 0 3-1.3 5-1.3 1.8 0 3.6.7 4.8 2.4-1.6 1-2.5 2.4-2.5 4Z"/></svg>',
];
const brand = '<a class="brand" href="#top"><img alt="" src="/assets/leaf-icon.png">leaftext</a>';
const docs = '<a href="docs/">Docs</a>';

const agents = ['Claude Code', 'Codex', 'Antigravity'];
const iconsByAgent = [
  Array.from({ length: 12 }, (_, i) => '<path transform="rotate(' + i * 30 + ' 12 12)" d="M12 3v6"/>').join(''),
  '<path d="m5 7 5 5-5 5m8 0h6"/>',
  '<path d="M2 18C8 18 7 5 12 5s4 13 10 13c-7 0-7-7-10-7s-3 7-10 7" fill="currentColor" stroke="none"/>',
];

function badge(i) {
  return `<span class="badge agent-${i}"><svg aria-label="${agents[i]}" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${iconsByAgent[i]}</svg></span>`;
}

function stories() {
  const team = agents.map((name, i) => '<span>' + badge(i) + name + '</span>').join('');
  const work = [
    ['Research', [2, 'Find trailheads'], [0, 'Check permits'], [2, 'Check closures']],
    ['Maps', [1, 'Plot routes'], [2, 'Mark water stops'], [1, 'Check distances']],
    ['Writing', [0, 'Draft walks'], [2, 'Write captions'], [0, 'Edit chapters']],
    ['Production', [0, 'Lay out pages'], [1, 'Test links'], [1, 'Build EPUB']],
  ];
  const groups = work.map(([name, ...tasks]) =>
    '<div class="team"><strong>' + name + '</strong>' +
    tasks.map(([i, job]) => '<div class="task">' + badge(i) + job + '</div>').join('') + '</div>'
  ).join('');
  const views = [
    ['chief', 'Chief of staff', 'Your chief of staff', `
      <h2>Who runs your Wisp?</h2>
      <div class="agents">${team}</div>
      <div class="request">Turn my podcast into a newsletter. Pull the best quotes, too.</div>
      <div class="speaker">Wisp <small>Running on Codex</small></div>
      <p>I’ll have Claude draft the newsletter and Antigravity pull quotes. I’ll check each quote against the recording and send you the draft.</p>`],
    ['factory', 'AI factory', '12 agents · 1 field guide', `
      <div class="assignment"><h2>Build a guide to Sedona.</h2><div class="legend">${team}</div></div>
      <div class="lead">✦ Wisp · Chief of staff</div>
      <div class="teams">${groups}</div>
      <p>Wisp brings all twelve agents together over the Leaftext intercom and sends you the finished guide.</p>`],
    ['night', 'Night shift', 'Your night shift', `
      <div class="overnight">
        <div><div class="time">10:18 PM · Discord</div>
          <div class="request">We launch tomorrow. Check the store while I sleep. Flag anything that needs me.</div>
          <div class="speaker">Wisp <small>10:19 PM</small></div>
          <p>Codex is testing checkout. Claude has the product pages and Antigravity is checking stock. I’ll send you one report.</p>
        </div>
        <div><div class="time">7:00 AM · Wisp</div>
          <h2>One call before launch.</h2>
          <p>All six test orders went through. Claude caught two outdated shipping dates.</p>
          <p class="decision">The blue jacket sold out overnight. Should I hide it or take preorders?</p>
        </div>
      </div>
      <small class="awake">Wisp can keep working with the window closed while your computer stays awake.</small>`],
  ];
  return `<div class="stage" role="group" aria-label="Wisp examples">
    ${views.map(([id], i) => `<input type="radio" name="wisp-story" id="show-${id}" aria-controls="story-${id}"${i === 0 ? ' checked' : ''}>`).join('')}
    <div class="picker">${views.map(([id, label]) => `<label for="show-${id}">${label}</label>`).join('')}</div>
    <div class="stories">${views.map(([id, , title, content]) =>
      `<section class="story" id="story-${id}"><div class="story-bar"><strong>${title}</strong><small>Example</small></div><div class="story-body">${content}</div></section>`
    ).join('')}</div>
  </div>`;
}

export function paragraphPlace(classes, html) {
  if (!Array.from(classes || []).includes('front-hero-line')) return null;
  return /<img|leaf-md-button/.test(html) ? null : 'front-hero-line';
}

/**
 * The README's section headings with the ids the layout finds its parts by held where they were, so a visitor typing a word into the comparison heading or a card title does not rename the section out from under the layout. `held` is the list this answered last time, or nothing; a README with a different number of sections starts the list again. Only the ids the layout reads are held, and each stays on the heading at its own place in the README.
 */
export function holdLaidOutIds(html, held) {
  const laidOut = new Set([COMPARE_ID, PRINCIPLES_ID]);
  const ids = [...html.matchAll(/<h2 id="([^"]*)"/g)].map((found) => found[1]);
  if (!held || held.length !== ids.length) return { html, ids };
  let at = 0;
  const steady = html.replace(/<h2 id="([^"]*)"/g, (tag, id) => {
    const was = held[at++];
    return id !== was && laidOut.has(was) && !ids.includes(was) ? `<h2 id="${was}"` : tag;
  });
  return { html: steady, ids: held };
}

export function layoutFrontPage(html) {
  const { body, pager } = inner(html);
  const all = sections(body);
  const intro = all.get('');
  const title = intro.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0];
  const line = paragraphs(intro)[0];
  const buttons = [...intro.matchAll(/<a\b[^>]*href="([^"]+\.(?:exe|dmg))"[^>]*>/g)];
  if (!title || !line || buttons.length !== 2 || !buttons[0][1].endsWith('.exe')) throw new Error('Missing README title, lead or downloads');
  const features = [...sectionOf(all, PRINCIPLES_ID).matchAll(/<li>\s*<strong>(.*?)<\/strong>\s*([\s\S]*?)<\/li>/g)];
  if (features.length !== 3) throw new Error('Expected three features under Working together');
  const chart = sectionOf(all, COMPARE_ID).match(/<section class="compare-chart">[\s\S]*?<\/section>/)?.[0];
  if (!chart) throw new Error('Missing comparison');
  const heading = title.replace('<h1 ', '<h1 class="front-hero-title" ').replace(' meet ', ' <i>meet</i> ');
  return `<article class="document-body ${FRONT_LAYOUT_CLASS}"><div class="mountain" id="top">
    <div class="sky">
      <canvas class="art" width="1440" height="1000" aria-hidden="true"></canvas>
      <button type="button" class="sun" hidden aria-label="Pause the sun"></button>
      <header class="wrap">${brand}<nav><a href="#compare">Compare</a>${docs}<a class="btn" href="${APP_DEMO}" data-app-window="demo">Try the app ↗</a></nav></header>
      <div class="title">${heading}${line.replace('<p', '<p class="front-hero-line"')}
        <div class="actions" id="get">
          <a class="btn" href="${buttons[0][1]}">${icons[0]}<span>Download for Windows</span></a>
          <a class="btn light" aria-label="Download for macOS" href="${buttons[1][1]}">${icons[1]}macOS</a>
        </div>
      </div>
      ${stories()}
    </div>
    <div class="wrap details">${features.map(([, name, words]) => '<section><h3>' + name + '</h3><p>' + words + '</p></section>').join('')}</div>
    <div id="compare" class="wrap compare">${chart.replace(/\sdata-leaf-proof="[^"]*"/g, '')}</div>
    <footer class="wrap">${brand}<div class="links">${docs}<a href="${INSTALL_GUIDE}#install">Install help</a><a href="#get">Download ↑</a></div></footer>
  </div>${pager}</article>`;
}
