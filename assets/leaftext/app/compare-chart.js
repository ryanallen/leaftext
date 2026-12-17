// The homepage uses the agent comparison under “The harness chart”. The reader tables have a separate list under “The chart”.

// The bake runs without a DOM. The browser reuses the chart from the first response.

/** The page that explains the chart and lists its subject pages. */
export const COMPARE_INDEX = 'docs/05-compare.md';

/** The id the renderer gives the README heading the chart is drawn under. */
export const COMPARE_SEAM_ID = 'how-leaftext-compares';

/** A path spelled from the top of the site, with `.` and `..` resolved against the file it was written in. */
function resolvePath(href, fromPath) {
  const base = new URL(fromPath, 'https://leaftext.invalid/');
  const url = new URL(href, base);
  return decodeURI(url.pathname.slice(1)) + url.search + url.hash;
}

/** Resolve the pages listed under one heading relative to the comparison index. */
export function chartPagePaths(indexMarkdown, indexPath = COMPARE_INDEX, heading = 'The chart') {
  const text = indexMarkdown.replace(/\r\n/g, '\n');
  const section = text
    .split(/^## /m)
    .slice(1)
    .find((part) => part.startsWith(heading + '\n'));
  if (!section) return [];
  return [...section.matchAll(/^\d+\.\s+\[[^\]]+\]\(([^)\s]+\.md)\)/gm)].map((m) => resolvePath(m[1], indexPath));
}

/** Every relative link in a drawn page made to work from the top of the site, the way the README spells its own. Such a link opens here in the same tab, so the renderer's `rel` has nothing to do on it and goes — the chart carries thousands. */
function relink(html, fromPath) {
  return html.replace(/href="([^"]*)"( rel="noopener noreferrer")?/g, (whole, href) => {
    if (!href || /^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) return whole;
    return `href="${resolvePath(href, fromPath)}"`;
  });
}

/** A drawn document without the article around it and without the Previous and Next strip the renderer leaves waiting at its foot. */
function inner(html) {
  return html
    .replace(/<nav class="docs-pager[\s\S]*?<\/nav>/, '')
    .replace(/^\s*<article\b[^>]*>/, '')
    .replace(/<\/article>\s*$/, '');
}

const plain = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** One subject page read into what the chart draws of it. */
function readPage({ path, html }) {
  const body = relink(inner(html), path);
  const title = /<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(body);
  const subtitle = /<blockquote>\s*<p>([\s\S]*?)<\/p>\s*<\/blockquote>/.exec(body);
  if (!title || !subtitle) throw new Error(`${path} has no title and one-line subtitle to name its group by`);
  const rest = body.slice(subtitle.index + subtitle[0].length);
  // Each group's heading becomes its table's caption, and its id moves onto the table with a prefix, so no group can take an address the README already uses.
  const tables = rest.replace(/<h2 id="([^"]*)">([\s\S]*?)<\/h2>\s*<table>/g, (_, id, name) => `<table id="compare-${id}"><caption>${name}</caption>`);
  const rows = (tables.match(/<tr><td/g) || []).length;
  const glance = tables.match(/<tr><td[^>]*><strong>[\s\S]*?<\/tr>/g) || [];
  const head = /<thead>[\s\S]*?<\/thead>/.exec(tables);
  return { title: plain(title[1]), subtitle: plain(subtitle[1]), tables, rows, glance, head: head ? head[0] : '' };
}

/** The legend the docs page gives the chart: its paragraphs between `## The chart` and the list of pages. */
function legendOf(indexHtml) {
  const found = /<h2 id="the-chart">[\s\S]*?<\/h2>([\s\S]*?)<ol>/.exec(indexHtml);
  if (!found) throw new Error(`${COMPARE_INDEX} has no legend under its chart heading`);
  return relink(found[1].trim(), COMPARE_INDEX);
}

const count = (n) => `${n.toLocaleString('en-US')} ${n === 1 ? 'feature' : 'features'}`;

/**
 * The whole chart as one section of HTML: the legend, the short matrix open, and a folded group per subject page.
 *
 * `indexHtml` is `COMPARE_INDEX` drawn by the renderer, and `pages` the subject pages it lists, in its order, each `{ path, html }`.
 */
export function drawCompareChart(indexHtml, pages) {
  return `<section class="compare-chart">${legendOf(indexHtml)}\n${drawMatrix(pages)}\n</section>`;
}

/** The short matrix open and a folded group per subject page, without the legend. */
function drawMatrix(pages) {
  if (!pages.length) throw new Error(`${COMPARE_INDEX} lists no chart pages to draw`);
  const read = pages.map(readPage);
  const glance = read.flatMap((page) => page.glance);
  if (!glance.length) throw new Error('no chart row is bold, so there is no short matrix to open on');
  const head = read[0].head.replace(/<th>[\s\S]*?<\/th>/, '<th>At a glance</th>');
  const groups = read
    .map(
      (page) =>
        `<details class="compare-group"><summary><strong class="compare-group-title">${page.title}</strong> — <span class="compare-group-subtitle">${page.subtitle}</span> · <span class="compare-group-count">${count(page.rows)}</span></summary>${page.tables}</details>`,
    )
    .join('\n');
  return `<table class="compare-glance">${head}<tbody>\n${glance.join('\n')}\n</tbody></table>\n${groups}`;
}

/** The README drawn with the chart after the paragraph under its compare heading. Refuses a README that no longer asks for it, so a renamed heading stops the publish rather than dropping the chart in silence. */
export function fillCompareSeam(frontHtml, chartHtml) {
  // The heading may wear the mark the app's page proves it with, so it is found by its id alone.
  const heading = frontHtml.search(new RegExp(`<h2 id="${COMPARE_SEAM_ID}"[\\s>]`));
  if (heading < 0) throw new Error(`the README has no "How Leaftext compares" heading to draw the chart under`);
  const paragraph = frontHtml.indexOf('</p>', heading);
  const next = frontHtml.indexOf('<h2', heading + 1);
  if (paragraph < 0 || (next >= 0 && paragraph > next))
    throw new Error('the README says nothing under its "How Leaftext compares" heading, where the chart follows one line');
  const at = paragraph + '</p>'.length;
  return frontHtml.slice(0, at) + '\n' + chartHtml + frontHtml.slice(at);
}

/** How many chart rows a drawn page carries in its groups, the short matrix aside. */
export function chartRowCount(html) {
  let total = 0;
  for (const match of html.matchAll(/<details class="compare-group">([\s\S]*?)<\/details>/g)) total += (match[1].match(/<tr><td/g) || []).length;
  return total;
}

const explanations = new Map([
  [
    'Agents can message each other',
    'Claude Code, Codex and Gemini in Google Antigravity can send each other requests and replies. You can also run local models with Ollama or LM Studio.',
  ],
  [
    'Control desktop apps',
    'Share a window and ask by voice or text. Leaftext can point to a control or click and type with your approval. Jev can help identify the right control.',
  ],
  [
    'Discord, Slack or iMessage',
    'Ask Wisp, your personal assistant, to split a job among your agents and report back via Discord, Slack or iMessage on Mac.',
  ],
]);
const [yes, no] = [
  '<svg role="img" aria-label="Yes" viewBox="0 0 24 24"><path d="m4 12 5 5L20 6" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>',
  '<svg role="img" class="no" aria-label="No" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>',
];

export const AGENT_COLUMNS = ['Feature', 'Leaftext', 'Pi', 'Claude Desktop', 'Codex / ChatGPT', 'Cursor / Grok Build', 'Hermes'];

/** Only bold rows appear on the landing. The linked sources and the rest of the table stay on the documentation route. */
export function agentChart(markdown) {
  const cells = (line) =>
    line
      .trim()
      .slice(1, -1)
      .split('|')
      .map((word) => word.trim());
  const tables = markdown.match(/(?:^\|[^\n]+(?:\n|$))+/gm) || [];
  if (tables.length !== 5) throw new Error('Missing comparison sections');
  const lines = tables.flatMap((table) => {
    const [header, divider, ...rows] = table.trim().split(/\r?\n/);
    if (cells(header).join('|') !== AGENT_COLUMNS.join('|') || !divider || !rows.length) throw new Error('Missing agent comparison columns');
    return rows;
  });
  const hosts = ['leaftext.com', 'pi.dev', 'claude.com', 'learn.chatgpt.com', 'docs.grok.com', 'hermesagent.com'];
  function sourceMatches(mark, index) {
    const link = /^\[(✅|❌)\]\(([^)]+)\)$/.exec(mark);
    if (!link) return false;
    const url = new URL(link[2], 'https://leaftext.com/docs/');
    return url.protocol === 'https:' && (url.hostname === hosts[index] || url.hostname.endsWith('.' + hosts[index]));
  }
  const head = AGENT_COLUMNS.map((name, i) => {
    const word =
      i === 0 ? '' : i === 1 ? '<img alt="" src="/assets/leaf-icon.png">Leaftext' : name.replace(' / ', ' /<br>').replace('Claude ', 'Claude<br>');
    return `<th scope="col">${word}</th>`;
  }).join('');
  const shown = new Set();
  const rows = lines
    .map((line, i) => {
      const [name, ...marks] = cells(line);
      if (marks.length !== 6 || marks.some((mark, index) => !sourceMatches(mark, index))) throw new Error('Missing linked mark for ' + name);
      if (!name.startsWith('**')) return '';
      const label = name.slice(2, -2);
      if (!explanations.has(label) || shown.has(label)) throw new Error('Unexpected front page feature ' + name);
      shown.add(label);
      const tip = 'agent-tip-' + i;
      const info = `<button type="button" class="define" aria-controls="${tip}" aria-expanded="false" aria-describedby="${tip}">${label}</button><span hidden role="tooltip" id="${tip}">${explanations.get(label)}</span>`;
      return `<tr><td role="rowheader"><span class="meaning">${info}</span></td>${marks.map((mark) => '<td>' + (mark.includes('✅') ? yes : no) + '</td>').join('')}</tr>`;
    })
    .join('');
  if (shown.size !== explanations.size) throw new Error('Incomplete front page comparison');
  return `<section class="compare-chart"><h2>Compare agent apps</h2><table aria-label="Compare agent apps"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>
    <p class="scope">A check in the last row means at least one service. Wisp supports Discord and Slack, plus iMessage on Mac.</p>
    <p class="scope">Built-in features only. Pi offers <a href="https://pi.dev/packages/%40ctliz/agent-intercom-pi">Agent Intercom</a> as an extension.</p>
    <a class="more" href="docs/05-agent-apps.md">Full comparison ↗</a></section>`;
}

export function frontWithChart(frontHtml, index, bodies) {
  const paths = chartPagePaths(index, COMPARE_INDEX, 'The harness chart');
  if (paths.length !== 1 || !bodies.has(paths[0])) throw new Error('Missing agent comparison page');
  return fillCompareSeam(frontHtml, agentChart(bodies.get(paths[0])));
}
