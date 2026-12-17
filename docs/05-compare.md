# How it compares

> Compare agent apps, readers and editors

Start with [agent apps](05-agent-apps.md) for teamwork and desktop control. Jump to [readers and editors](#the-chart) for file formats, navigation and editing.

## The harness chart

Which agents can talk to each other, use desktop apps or keep working while you close your laptop?

✅ means the feature is available. ❌ means the standard app lacks it. The three bold rows appear on the homepage. Each mark links to a source.

Sources checked 16 December 2026, 9:40pm.

1. [Compare agent apps](05-agent-apps.md)

## The chart

Compare Leaftext with Obsidian, Typora and Calibre for reading and editing files.

| Mark | Means |
| --- | --- |
| ✅ | The app does this, and the link is where it says so |
| ❌ | It does not, only converts the file first, or is not that kind of app |
| ? | Neither its pages nor the app settle it |

A mark linking to [how the marks were checked](05-compare.md#how-the-marks-were-checked) comes from a test in the app itself.

Sources read 16 October 2026, 10:38pm. The apps themselves checked 23 September 2026, 10:14am.

1. [Agents and the harness](06-comparison-chart/00-agents-and-the-harness.md)
2. [Files and formats](06-comparison-chart/01-files-and-formats.md)
3. [Markdown and diagrams](06-comparison-chart/02-markdown-and-diagrams.md)
4. [Reading and moving around](06-comparison-chart/03-reading-and-moving-around.md)
5. [Writing and editing](06-comparison-chart/04-writing-and-editing.md)
6. [Library, search and sync](06-comparison-chart/05-library-search-and-sync.md)
7. [Look and feel](06-comparison-chart/06-look-and-feel.md)
8. [Progress](06-comparison-chart/07-progress.md)
9. [Install, updates and privacy](06-comparison-chart/08-install-updates-and-privacy.md)
10. [Export and the published site](06-comparison-chart/09-export-and-the-published-site.md)
11. [Coming](06-comparison-chart/10-coming.md)

### Notes on some marks

- **Books and Office files.** Obsidian's own format list names neither. Typora converts them to Markdown through Pandoc. Calibre converts a Word file into an ebook rather than opening it.
- **Missed responses.** [Obsidian](https://obsidian.md/help/resources), [Typora](https://support.typora.io/Get-Logs/) and [Calibre](https://manual.calibre-ebook.com/generated/en/calibre-debug.html) describe diagnostics, but no response monitor, so those rows stay unknown.
- **Agent status.** [Obsidian](https://obsidian.md/help/Plugins/Core%2Bplugins), [Typora](https://support.typora.io/) and [Calibre](https://manual.calibre-ebook.com/viewer.html) show no console row with an agent's model and limits, so those rows stay unknown.

## How the marks were checked

Where an app's own pages say nothing about a row, the mark comes from the app itself, installed on Windows. A check means that copy did it; a cross means it has no command, setting or behavior that does.

### Obsidian

Obsidian 1.13.7, opened on an empty vault of test notes with every core plugin switched on. Its commands, hotkeys and settings were listed, notes in each text encoding were opened and saved, and its find bar, reading view and editor were tried on them. What it draws was read out of its own interface text and stylesheet.

### Typora

Typora 1.14.10, read through its menus, preferences and messages, the editor code it installs, the help pages it ships beside itself, and what it registers with Windows.

### Calibre

calibre 9.15, read through its E-book viewer, what it registers with Windows, and the viewer's own published source.

## Working beside AI

Leaftext runs [Claude Code, Codex and Antigravity](01-features/10-agents.md) beside your files, and they can read and edit the page you are on.

An AI tool can also write you a glossary. Ask it for a `GLOSSARY.md` beside a book or a folder of notes, with one `##` heading per hard term. Leaftext then underlines each term wherever it appears and opens its entry over the page. [How to write one →](01-features/02-navigation.md#author-a-glossary)

## On our roadmap

Every row in [Coming](06-comparison-chart/10-coming.md) is planned, or built and not yet switched on.

### Outside tools through MCP

Leaftext will start the tool servers you list, for an assistant working inside the app.

## Next

- [Meet Leaftext](01-introduction.md) for everything it does.
- [Rendering](01-features/01-rendering.md) for every format it reads.
- [Install it](02-installation.md) and open your own files.
