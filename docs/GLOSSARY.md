# Glossary

Every word Leaftext uses for a part of itself, in one file, alphabetically. Wherever one of these terms appears in a page, Leaftext links it for you; clicking the link opens that entry in a [bottom sheet](GLOSSARY.md#bottom-sheet) over the page you are reading, so you never leave the document. You can also link one by hand — `[minimap](GLOSSARY.md#minimap)` from a page in this folder, `[minimap](../GLOSSARY.md#minimap)` from a page one level down.

## Alert

A block quote that opens with `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]` or `> [!CAUTION]`. It renders as a colored callout in the theme's own colors. Also called a callout. See [Rendering](01-features/01-rendering.md#blockquotes-and-alerts).

## Alias

Another name a note answers to, listed in its `aliases` [frontmatter](GLOSSARY.md#frontmatter) field. Every alias works wherever the file's own name works: a [wikilink](GLOSSARY.md#wikilink) resolves to it, the [graph view](GLOSSARY.md#graph-view) draws that edge, [vault search](GLOSSARY.md#vault-search) matches it, and [typing help](GLOSSARY.md#typing-help) offers it. A real file name always beats an alias, and a node on the map keeps its file's name. Thirty-two per note. See [Library](01-features/03-library.md#other-names).

## App bar

The strip along the top of the window: the leaf mark, the [library pane](GLOSSARY.md#library-pane) button, Back and Forward, the [tab](GLOSSARY.md#tab) strip, then Open and Export at the right. **New** is the first row of the [library pane](GLOSSARY.md#library-pane). The palette that opens the [theme picker](GLOSSARY.md#theme-picker) is at the foot of the [library pane](GLOSSARY.md#library-pane) rather than up here. There is no Settings button; the [update bell](GLOSSARY.md#update-bell) joins the right-hand group only while there is something to install. It is also the title bar — drag it to move the window, double-click it to maximize or restore — with Leaftext's own window buttons on both: squares at its right end on Windows, three theme-colored dots at its left end on a Mac. What it holds is about the app; what the [floating toolbar](GLOSSARY.md#floating-toolbar) holds is about the document.

## Appearance

Whether a [theme family](GLOSSARY.md#theme-family) shows its light or its dark variant. Four choices: System (follow the operating system), Light, Dark, and [Daylight](GLOSSARY.md#daylight).

## Autolink

A bare web address, `www.` name or email address in your text, turned into a working link without you writing the link syntax.

## Back and Forward

Movement through a [tab](GLOSSARY.md#tab)'s own history, like a browser. Each tab keeps its own — files you opened, and jumps you made inside a document.

## Block

One unit of a document: a paragraph, a heading, a list item, a table, a code fence, a quote. Blocks are what the [block gutter](GLOSSARY.md#block-gutter) moves, what [inline editing](GLOSSARY.md#inline-editing) edits one at a time, and what a [scroll anchor](GLOSSARY.md#scroll-anchor) points at.

## Block gutter

The live strip in the page's left margin. Hover it and two controls follow the line you are level with: a **handle** to drag a [block](GLOSSARY.md#block) somewhere else, and a **plus** that opens the [insert row](GLOSSARY.md#insert-row). Markdown and XML only. See [Editing](01-features/07-editing.md#the-block-gutter).

## Blockquote

Text marked with `>`, rendered with a left bar and a hanging indent. Nest them by adding more `>`. An [alert](GLOSSARY.md#alert) is a blockquote with a label.

## Bottom sheet

A panel that slides up over the reading view without taking you off the page — used for [glossary](GLOSSARY.md#glossary) entries, the [theme picker](GLOSSARY.md#theme-picker), the start screen's folded lists and the flowchart editor's shape picker. It rides a little past its seat and settles back onto it, and leaves quicker than it arrived — pulling up briefly first, unless you dragged it away, in which case it goes straight off. Under [Reduce Motion](GLOSSARY.md#reduce-motion) it arrives and leaves in place. Dismiss it with its close button, by clicking outside it, with `Escape`, or by dragging the grab bar at its top downwards.

## Breadcrumb

On a published site, the page's path across the top of the [library pane](GLOSSARY.md#library-pane) — `Fieldwork › docs › features`. Click any crumb to step back to that level. What does not fit collapses into a `…` menu. The app's own pane opens on its New, Search and Library rows instead.

## Bubble

A small box that floats over the window on a first launch with a chevron aimed at one control, saying what pressing that control does. It goes the moment you point at that control, or press it, and never comes back. The bubble itself ignores the pointer, so crossing it takes nothing away and blocks nothing. One per launch at most, with a quiet launch between two of them, and nothing at all once you have met them. Anything standing over the whole window takes it down while it is up, without counting it met — a [sheet](GLOSSARY.md#sheet), and a picture, a table or a [diagram](GLOSSARY.md#mermaid-diagram) opened on the whole window — and it comes back once the last of them has gone. See [Library](01-features/03-library.md#the-bubble-on-your-first-launch).

## Byte order mark

A few bytes some editors write at the very start of a file to say how the rest is spelled. Leaftext reads it to pick the [file encoding](GLOSSARY.md#file-encoding), strips it from the text, and writes it back on save — so a file never quietly changes shape.

## Code block

A fenced run of code (```` ``` ````). Tag it with a language for [syntax highlighting](GLOSSARY.md#syntax-highlighting), a language badge, and a Copy button that appears on hover. Clicking into one in the [reading view](GLOSSARY.md#reading-view) hands you the code, never the fences.

## Code view

The document as its raw source — line-numbered, editable, and colored for Markdown, HTML, XML, YAML, JSON and the XML inside a Word, Excel, PowerPoint or OpenDocument file, with every other format Leaftext reads drawn as plain text here. Reach it from the [floating toolbar](GLOSSARY.md#floating-toolbar). It is [Monaco](GLOSSARY.md#monaco) underneath, and it edits every format Leaftext opens but one: an [EPUB book](01-features/01-rendering.md#epub-books) is made of several source files, so it says so rather than showing one. See [Editing](01-features/07-editing.md#code-view).

## Collapsible section

A `<details>` / `<summary>` pair, folded away until you click it. Add `open` to start it expanded.

## Comment thread

A conversation about one block of a Markdown note: started on selected words with **Comment** on the [format bar](GLOSSARY.md#format-bar), kept as one line above the block, marked in the margin with a dot while open, and moved to the Resolved list at the foot of the page once resolved. See [Editing](01-features/07-editing.md#comments).

## CommonMark

The Markdown standard Leaftext parses. [GFM](GLOSSARY.md#gfm) is what it adds on top.

## Confirmation

The one question the app asks before it does something: a box over the dimmed page, naming what is about to happen. Only [Delete](GLOSSARY.md#file-actions) asks. Escape or a click on the dim cancels, Enter goes ahead, and the safe answer is where the pointer already is. Cut, copy, paste and rename do not ask, because each is reversible by hand and asking about all of them is how asking stops being read.

## CSV file

A `.csv` or `.tsv` file. Leaftext reads it as one table, the first record as its headings and one row per record under them, split on a tab for `.tsv` and on a comma or a semicolon for `.csv`; every cell can be typed into and is written back quoted only where it has to be. See [Rendering](01-features/01-rendering.md#csv-files).

## Data file

A `.json`, `.yaml` or `.yml` file. Leaftext reads it as a page — headed sections, aligned fields, and record tables — by the same shape rules the generic [XML reader](GLOSSARY.md#xml-reader) uses. See [Rendering](01-features/01-rendering.md#data-files-json-and-yaml).

## Daylight

An [appearance](GLOSSARY.md#appearance) that shows the light variant between 09:00 and 18:00 local time and the dark variant otherwise.

## Desktop Control

The strip **+ New → Desktop Control** puts at the top of your screen, holding Claude Code, Codex or Antigravity over any other app. You type or say a request and choose the window to share: for guidance only, the agent circles the control and leaves a note while you press it; with control allowed, it clicks and types, and each action waits for your review first. See [Agents](01-features/10-agents.md#desktop-control).

## Email file

An `.eml`, `.mht` or `.mhtml` file — what Gmail, Outlook and Apple Mail export. Leaftext opens it as the message it carries: subject, address fields, the body, inline images and a list of attachments. Nothing in it reaches the network. See [Rendering](01-features/01-rendering.md#email-eml).

## Emoji shortcode

A GitHub-style name between colons — `:rocket:` — rendered as the emoji.

## Field type

What one [frontmatter](GLOSSARY.md#frontmatter) field holds. Six of them, the same six Obsidian uses: text, list, number, checkbox, date, and date and time. Four things decide it, each beating the one before: the quotes the file already carries, so `version: "1.0"` is text where bare `1.0` is a number; then the value's own shape; then the vault's `.obsidian/types.json` if it has one; then a `leaftext-types` line in the note, one `key=type` per item. `aliases`, `cssclasses` and `tags` are always lists. See [Rendering](01-features/01-rendering.md#frontmatter).

## File actions

The right-click menu in the [library pane](GLOSSARY.md#library-pane) and on a page being read. On a file: Open, Cut, Copy, Copy path, Rename, Reveal file, Properties, Delete. On the page: Copy where words are highlighted, then Favorite, Copy path, Reveal file, Properties, Delete. On a folder on this computer: Open folder, Paste, Reveal folder, Properties; the empty space around its rows offers the same actions except Open folder. A [Books online](01-features/03-library.md#books-online) category offers only Open folder. Delete goes to the Recycle Bin or Trash, not away for good, and it asks first — see [Confirmation](GLOSSARY.md#confirmation).

## File association

The registration that makes a file type carry the leaf icon and offer Leaftext under **Open with**. Installing claims every extension Leaftext reads, but never takes one another app already owns. See [Installation](02-installation.md#file-associations).

## File encoding

How a file spells its characters. Leaftext reads UTF-8, and UTF-16 or UTF-32 by their [byte order mark](GLOSSARY.md#byte-order-mark). **A file is saved back the way it was read.** See [Rendering](01-features/01-rendering.md#file-encodings).

## File tree

The [library pane](GLOSSARY.md#library-pane)'s file list, shown while Library is pressed — one folder at a time, with a row that steps back out. Each click reads exactly one directory, so nothing below what you opened is ever touched.

## Floating toolbar

The small bar over the foot of the page. It holds the three views — [reading](GLOSSARY.md#reading-view), [code](GLOSSARY.md#code-view) and [graph](GLOSSARY.md#graph-view) — with the one you are in filled in the accent color, plus [Undo](GLOSSARY.md#undo) and [Save](GLOSSARY.md#save) when there is an edit to take back or write. The settings of the view you are in ride in a tray behind the bar instead of on it: the [padlock](GLOSSARY.md#padlock), the [speed reader](GLOSSARY.md#speed-reader), the [typing help](GLOSSARY.md#typing-help) wand and the [graph size](GLOSSARY.md#graph-size), whichever of them that view has, and the tray and its handle go where a view has none. A small handle pokes above the button of the view you are in, and resting on it or reaching the tray with the Tab key slides it out over the page; moving away puts it back. On a touchscreen a tap on that button brings it out and a second tap puts it away. No document, no bar.

## Flowchart editor

A full-window sheet for drawing a [Mermaid](GLOSSARY.md#mermaid-diagram) flowchart instead of typing it: a canvas on the left, the Mermaid text on the right, each following the other. Open it from the [insert row](GLOSSARY.md#insert-row) or from the flowchart button on a diagram already in the page. Nothing is written until Save. See [Editing](01-features/07-editing.md#the-flowchart-editor).

## Footnote

A `[^name]` reference in the text with its definition collected at the foot of the page, each carrying a link back to where it was cited.

## Format bar

The small bar that appears over words you highlight: copy, highlight, annotate and [comment](GLOSSARY.md#comment-thread) for the words on any page, and on an unlocked one bold, italic, strikethrough, code and link in front of those, then text, a bigger or smaller heading, and quote for the whole [block](GLOSSARY.md#block). A button with nowhere to go grays out. What it holds follows the [padlock](GLOSSARY.md#padlock), because marking a passage up needs no block opened for typing. See [Editing](01-features/07-editing.md#the-format-bar).

## Formula line

A commented line under a table saying how one or more of its cells get their values — `<!-- TBLFM: @>$4=sum(@2..@-1) -->` — in the syntax org-mode uses. Leaftext keeps every cell it names right as the rows around them change, marks each one with a thin bar on its leading edge, and holds a row whose cells are all kept that way out of a [sort](01-features/07-editing.md#editing-a-table). It is an ordinary HTML comment, so a file carrying one stays a plain Markdown file. Right-clicking a cell writes one without typing it. See [Editing](01-features/07-editing.md#a-table-that-adds-itself-up).

## Frontmatter

A leading `--- … ---` block of metadata at the top of a file. Leaftext renders it as a table above the document, drawing each field as the thing it is — a checkbox as a checkbox, a list as items — and keeping the case the key was written in. Only the first block counts; a later `---` is a horizontal rule. Nesting is not part of it: an indented `key: value` is refused rather than read as a field of its own. See [Rendering](01-features/01-rendering.md#frontmatter).

## GFM

GitHub Flavored Markdown — the tables, [task lists](GLOSSARY.md#task-list), strikethrough and [autolinks](GLOSSARY.md#autolink) that sit on top of [CommonMark](GLOSSARY.md#commonmark).

## GitHub sync

Pointing a [vault](GLOSSARY.md#vault) at a GitHub repository and pushing to it. Leaftext never holds a token — it runs the `git` already on your machine. [Sync](GLOSSARY.md#sync-button) commits, rebases onto GitHub only when GitHub holds something new, and pushes; it starts on a press unless that vault has automatic sync turned on. See [Library](01-features/03-library.md#github-sync).

## Glossary

The shared `GLOSSARY.md` this page is one of. Leaftext finds it by walking up from the open document, matches its terms in every document it draws as prose, data, a book or an office file, and links them for you — so one file defines the words for a whole set of documents. Resting on a term draws its entry in the [link hint](GLOSSARY.md#link-hint); clicking one opens it in a [bottom sheet](GLOSSARY.md#bottom-sheet). See [Navigation](01-features/02-navigation.md#glossary).

## Graph size

How much of your [vault](GLOSSARY.md#vault) the [graph view](GLOSSARY.md#graph-view) draws: **Focus** (the open document and its direct links), Medium, Large, or Everything. A labeled dropdown in the tray behind the [floating toolbar](GLOSSARY.md#floating-toolbar), there only while the map is up; hover the handle above the graph button, or tap the graph button on a touchscreen, to bring it out. See [Settings](01-features/05-settings.md#graph-size).

## Graph view

A force-directed map of how your documents link to each other. Each **node** is a document or a [web address](GLOSSARY.md#web-address-node); each **edge** is a link that resolves, with an arrowhead at the document being linked to. Click a node to open that document and stay on the map, which redraws around it and flies to its node; drag to reposition, scroll to zoom. It needs a document open — not a [vault](GLOSSARY.md#vault). See [Library](01-features/03-library.md#graph).

## Grove

Your record of using Leaftext: thirteen [Growth areas](GLOSSARY.md#growth-area) for different kinds of activity and one overall [Grove level](GLOSSARY.md#grove-level). It stays on your computer and can be turned off. Open it from the [Grove pill](GLOSSARY.md#grove-pill). See [Your Grove](01-features/09-progress.md#open-your-grove).

## Grove level

The level shared by everything you do in Leaftext. [XP](GLOSSARY.md#xp) from every [Growth area](GLOSSARY.md#growth-area) fills its bar; when the bar is full, hold it to take the next level and receive [Seeds](GLOSSARY.md#seeds). See [Your Grove](01-features/09-progress.md#grow-the-whole-grove).

## Grove pill

The button at the foot of the [library pane](GLOSSARY.md#library-pane) showing your [Grove level](GLOSSARY.md#grove-level). Press it to open the [Grove](GLOSSARY.md#grove) over the document you are reading. See [Your Grove](01-features/09-progress.md#open-your-grove).

## Growth area

One of thirteen kinds of activity the [Grove](GLOSSARY.md#grove) counts, such as reading, writing or making links. Each earns its own [XP](GLOSSARY.md#xp) and levels up as its bar fills; the same XP fills the overall [Grove level](GLOSSARY.md#grove-level). See [Your Grove](01-features/09-progress.md#what-it-counts).

## Home screen

What you see with no document open: **Choose file**, **New document**, and your [recent files](GLOSSARY.md#recent-files) — with your [favorites](01-features/02-navigation.md#favorites) in a column beside them once there are any. Standing in a [vault](01-features/03-library.md#vaults), the screen is that vault's: both lists are its own, and the small word above the headline is its name. Closing the last tab returns you here, and so does clicking the [leaf mark](GLOSSARY.md#leaf-mark).

## Icon pack

A whole set of the drawings the app's controls wear. Seven ship — Leaftext's own plus Feather, Lucide, Tabler, Remix Icon, Phosphor and Heroicons — and every [theme](GLOSSARY.md#theme-family) family wears one, so switching family changes the drawings along with the colors. There is nothing to pick separately. A control an outside pack has no drawing for keeps Leaftext's own. See [Themes → Icons](01-features/06-themes.md#icons).

## Image box

What the image button in the [insert row](GLOSSARY.md#insert-row) opens: **Choose file**, or a field for a web address. A picked file is never copied anywhere — the picture stays where you keep it, and the document records where that is.

## INI file

An `.ini` file. Leaftext reads it as a page of `[section]` headings with their keys and values under each, every key drawn with the spelling it was written with, and the values, the key names and the section headings all ready to be typed into. See [Rendering](01-features/01-rendering.md#ini-files).

## Inline editing

Editing the rendered page itself: click into a sentence and type, `Enter` to split a [block](GLOSSARY.md#block), `Backspace` at the start to merge it upward, click a checkbox to tick it. Every change is spliced back into the exact bytes it came from. See [Editing](01-features/07-editing.md#inline-editing-the-reading-view).

## Inline HTML

Raw HTML written in your Markdown. Leaftext keeps a curated set of safe tags — `<kbd>`, `<mark>`, `<sub>`, `<abbr>`, definition lists, `align` and `id` attributes — and strips the rest, keeping the inner text. `<script>`, event handlers and `javascript:` URLs never survive.

## Insert row

The row of block kinds that fans out when you press the plus in the [block gutter](GLOSSARY.md#block-gutter): text, heading, list, quote, code block, table, [image](GLOSSARY.md#image-box), [flowchart](GLOSSARY.md#flowchart-editor), divider. The first four open an empty block rather than writing one — nothing reaches the file until your first keystroke.

## Kiwix archive

A `.zim` file — offline Wikipedia, or another site saved the same way — that Leaftext reads one article at a time, never whole. Its articles open in one tab, links follow inside it, and the [find bar](01-features/02-navigation.md#find-in-this-document) gains a scope named after it for finding an article by title. See [Kiwix archives](09-details/rendering.md#kiwix-archives).

## Landmarks

Your highest number of words read and documents opened in a single day, shown beside today's counts in the [Grove](GLOSSARY.md#grove). See [Your Grove](01-features/09-progress.md#see-xp-as-it-lands).

## Leaf button

A Leaftext addition to Markdown: wrap a whole link in braces and it renders as a button. `{[Label](url)}` is a ghost button, `{{…}}` an outline one, `{{{…}}}` filled.

## Leaf mark

The leaf at the left of the [app bar](GLOSSARY.md#app-bar). Click it to return to the [home screen](GLOSSARY.md#home-screen). It never folds into the [overflow menu](GLOSSARY.md#overflow-menu).

## Library pane

The pane down the left side: the **New**, **Search** and **Library** rows, the last carrying the [vault switcher](GLOSSARY.md#vault-switcher), then your pinned chats and **All chats**, or the [file tree](GLOSSARY.md#file-tree) while Library is pressed. Vault-wide search is the [find bar](GLOSSARY.md#find-bar)'s **All files** scope. Toggle the pane with the panel button in the [app bar](GLOSSARY.md#app-bar). See [Library](01-features/03-library.md).

## Library sheet

What the [library pane](GLOSSARY.md#library-pane) becomes on a window too narrow to hold both it and a readable page: a full-width sheet over the document, dismissed by picking something. It is a description of the current window, not a saved preference.

## Link hint

The tooltip that names what a link is — glossary term, in-page jump, another document, external site, email — and shows the address it was written with. On a link to another document it also draws that document's opening and how many lines it is; on a [glossary](GLOSSARY.md#glossary) term it draws the entry itself, at the words' own size, capped and faded where the entry runs long. Mouse only. See [Navigation](01-features/02-navigation.md#link-hints).

## Link menu

The right-click menu on a link in a document you are reading: Open, Open in new page, Copy link, Copy link text, Reveal file, Copy path. Open says where it is sending you when that is out of Leaftext — **Open in browser** on an outside link, **Open in another app** on a file Leaftext does not read, **Open in your mail app** on an email address. The three that need a document in this app to act on are left out on an outside link and on an in-page jump. Ctrl-click (Cmd on macOS) or a middle click is the same as **Open in new page** — the linked document opens as a [tab](GLOSSARY.md#tab) behind the one you are reading, so you keep your place. See [Navigation](01-features/02-navigation.md#opening-a-link-in-a-new-page).

## Live reload

Leaftext noticing a file changed on disk and re-rendering it without losing your place. It watches the folder rather than the file, so atomic-save editors work, and it recognizes its own [saves](GLOSSARY.md#save) so a save never bounces the view. A document with unsaved edits is never clobbered.

## Loading page

The shape of the page that is arriving, shown over the reader while a document or a view is being built — a heading bar and the paragraph bars under it, on an opaque surface, so the document being replaced is not left showing through as though it were still the answer. It covers opening a file, Back and Forward, switching tabs, and toggling the [code view](GLOSSARY.md#code-view). A safety timeout lowers it even if a response never arrives. The [minimap](GLOSSARY.md#minimap) rail keeps a spinner of its own.

## Math

TeX between `$…$` for inline math and `$$…$$` for a displayed block, rendered offline.

## Mention

An `@name` in your text, highlighted; inside a Git repository it links to the person or team on GitHub. `#1` and `owner/repo#3` link to issues and pull requests the same way. Bare commit hashes are deliberately not linked.

## Mermaid diagram

A `mermaid` fenced [code block](GLOSSARY.md#code-block), drawn as a diagram by the bundled Mermaid runtime — fully offline, in your [theme's](GLOSSARY.md#theme-family) own colors and the face it reads documents in. Drag the drawing to move it inside its cell, and zoom with `Ctrl` and the wheel or the buttons in its corner, where a button beside them saves the diagram as its own Markdown file, picture or PDF. On an unlocked page two more buttons appear: one opens its text to edit, the other the [flowchart editor](GLOSSARY.md#flowchart-editor).

## Minimap

The slim rail down the right edge of the [reading view](GLOSSARY.md#reading-view). It is a real, scaled clone of the page — actual text, not abstract bars — so you can recognize a section by its shape. Click to jump, drag the [viewport indicator](GLOSSARY.md#viewport-indicator) to scroll, or turn the wheel over it to scroll the page as if the pointer were on it. See [Minimap](01-features/04-minimap.md).

## Missing-image mark

The single glyph, drawn in the page's own ink, that stands where a picture Leaftext cannot find would be. Its alt text shows on hover, and it looks the same on both platforms. A file that later appears is picked up by the next refresh.

## Monaco

The editor Visual Studio Code is built on, compiled into Leaftext and used for the [code view](GLOSSARY.md#code-view). It brings selection, undo, clipboard, IME and the [typing help](GLOSSARY.md#typing-help) widgets, and it keeps a multi-megabyte file responsive by drawing only the lines on screen.

## New document

A blank page in a new [tab](GLOSSARY.md#tab), started with **New** at the top of the [library pane](GLOSSARY.md#library-pane) or on the [home screen](GLOSSARY.md#home-screen). It opens with the reading view's [padlock](GLOSSARY.md#padlock) off and the caret ready, is called [*Untitled*](GLOSSARY.md#untitled) until its first [save](GLOSSARY.md#save), and has no file until then.

## Notarization

Apple's paid check that lets macOS vouch for an app. Leaftext is free and not enrolled, so macOS refuses its first launch. Nothing was scanned and nothing was found — let it through once and it opens normally forever after. See [Installation](02-installation.md#mac-blocks-the-first-launch).

## Outline

The open document's headings, listed in the [library pane](GLOSSARY.md#library-pane) in place of the file list, the page's own title first and every section indented under it, labeled with how many headings are in it. The heading you are reading is lit; click a row to jump to it. It is the document's structure as text, where the [minimap](GLOSSARY.md#minimap) is a picture of it.

## Overflow menu

The chevron menu the [app bar](GLOSSARY.md#app-bar)'s buttons fold into as the [tab](GLOSSARY.md#tab) strip fills, or as the bar itself runs wider than the window — trailing actions first, then Back and Forward, then the window controls. Both are watched, so a narrow window with nothing open keeps its own close, minimize and maximize on the bar; an empty strip has nothing to run out of. Tabs are never squeezed to make room. The [leaf mark](GLOSSARY.md#leaf-mark) and the [library pane](GLOSSARY.md#library-pane) button never fold. What the menu *reads* in is its own order, with the window controls at the foot: see [When the bar runs out of room](01-features/02-navigation.md#when-the-bar-runs-out-of-room).

## Padlock

The lock in the tray behind the [floating toolbar](GLOSSARY.md#floating-toolbar) that says whether you can type into the view you are in. There are two — one for the [reading view](GLOSSARY.md#reading-view), one for the [code view](GLOSSARY.md#code-view) — and they are independent, so unlocking the page you read does not open the file's own text. Both start locked and both are remembered across restarts; a [new document](GLOSSARY.md#new-document) opens with the reading view's turned off for you. Checkboxes toggle either way, and so do copy, highlight and annotate on the [format bar](GLOSSARY.md#format-bar).

## Pager

The **Previous / Next** bar at the foot of a document, for reading a folder in order. It appears where folders are connected by `README.md` files, and follows the same depth-first walk the docs site uses. On by default; switch it off in [Settings](01-features/05-settings.md#pager).

## Pinned headings

In the Markdown [code view](GLOSSARY.md#code-view), the headings you are reading under stay at the top edge as you scroll — the trail down to where you are, five rows at most. Each row is the real source line, and clicking it jumps there.

## Plain text file

A `.txt` file. Leaftext draws it as one block kept exactly as typed — every space and every line break, nothing reflowed and nothing parsed. See [Rendering](01-features/01-rendering.md#plain-text-files).

## Random

The last entry in the [theme picker](GLOSSARY.md#theme-picker). Not a palette but a preference: it draws a fresh [theme family](GLOSSARY.md#theme-family) at each launch, every family once before any repeats, and the rotation survives restarts.

## Reading view

The rendered document — the view Leaftext is for. Its two companions on the [floating toolbar](GLOSSARY.md#floating-toolbar) are the [code view](GLOSSARY.md#code-view) and the [graph view](GLOSSARY.md#graph-view).

## Recent files

The files you opened most recently, listed on the [home screen](GLOSSARY.md#home-screen) beside your [favorites](01-features/02-navigation.md#favorites); the last 50 are kept. Inside a [vault](01-features/03-library.md#vaults) the list is that vault's own files, and outside every vault it is all of them grouped by vault. Missing files drop off by themselves, and two spellings of one path collapse to a single entry.

## Reduce Motion

Your system's accessibility setting for cutting animation, which Leaftext follows. Turn it on and nothing in the app slides, rises or fades — [sheets](GLOSSARY.md#bottom-sheet), the [library pane](GLOSSARY.md#library-pane), menus, the [find bar](01-features/02-navigation.md#find-in-this-document), the [tab](GLOSSARY.md#tab) strip, anything that [folds open](01-features/01-rendering.md#collapsible-sections) and a document opening all arrive in place, and a control you point at takes its highlight in one frame instead of over a beat. Spinners keep turning more slowly, a [wide table](01-features/01-rendering.md#tables)'s edge marks stay, and a loading placeholder stays dim, because stopping any of the three would say something untrue. There is no control for it in the app. See [Settings](01-features/05-settings.md#reduce-motion).

## Relational table

An ordinary Markdown table with a temporary RDB view over it: cards, a board, a list, sorting, filtering and relations to rows in another table. The table stays as plain Markdown, and only an optional description comment is written. See [Relational tables](01-features/08-relational-tables.md).

## Save

Writing the buffer to your file, always explicitly. A green **Save** button (and `Ctrl+S` / `Cmd+S`) appears the moment the buffer differs from the file, and the [tab](GLOSSARY.md#tab) shows an [unsaved marker](GLOSSARY.md#unsaved-marker). There is no autosave — the one exception is ticking a checkbox, which saves on the spot. A [new document](GLOSSARY.md#new-document) is asked where to go on its first save.

## Scheduled task

One prompt for one agent in one folder, on a timetable, kept on the [Scheduled page](01-features/10-agents.md#scheduled). When it is due, Leaftext opens a new console behind the tab you are reading, starts the agent, types the prompt and presses Enter; its chat stands under Scheduled in Conversations. It runs only while Leaftext is running and the computer is awake. Not the same as the vault's dated checkboxes Home lists as scheduled.

## Scroll anchor

How Leaftext remembers a reading position: the nearest heading above the top edge, the [block](GLOSSARY.md#block) within that section, and a pixel offset. It survives a rerender, so images, diagrams and the [pager](GLOSSARY.md#pager) settling in cannot pull you away from the line you were reading.

## Seeds

What a [Grove level](GLOSSARY.md#grove-level) gives you when you take it. Each level gives the same number, whichever [Growth area](GLOSSARY.md#growth-area) earned the [XP](GLOSSARY.md#xp). Spend seeds to grow things in the Grove's one tree, where each waits for a Grove level; spent seeds do not come back. See [Your Grove](01-features/09-progress.md#grow-with-seeds).

## Settings

A plain JSON file on your machine, not a panel: there is nowhere to open. Every control stands where it applies — the palette at the foot of the [library pane](GLOSSARY.md#library-pane) for [theme](GLOSSARY.md#theme-family) and [appearance](GLOSSARY.md#appearance), the [graph view](GLOSSARY.md#graph-view)'s own toolbar for [graph size](GLOSSARY.md#graph-size) — and each one saves the moment you use it. See [Settings](01-features/05-settings.md).

## Sheet

A panel that slides up from the bottom edge over the whole window, dimming the page behind it and standing until you dismiss it: the [glossary](GLOSSARY.md#glossary), the [theme picker](GLOSSARY.md#theme-picker), the start screen's file list, and the flowchart editor with the shape picker inside it. Drag its top edge down to put it away. It wears the same dot grain as the [app bar](GLOSSARY.md#app-bar), tiled from its own top edge because it moves, and while one is up a first-launch [bubble](GLOSSARY.md#bubble) steps aside.

## Single window

One running Leaftext, however many windows it holds. Opening a file from Explorer or Finder while it is running adds a [tab](GLOSSARY.md#tab) to the window you were last in and brings it to the front; Control N, or launching it again with no file on Windows, opens another window, each with its own tabs, agents and vault.

## Skipped folders

The two things browsing leaves out, now that every other folder is listed: the operating system's own folders at the top of a drive, and a shortcut pointing at nothing. Search and the graph also refuse a shortcut, which can point back above itself and make their walk run forever.

## Slug

The anchor id made from a heading — `Bottom Sheet` becomes `#bottom-sheet`. Headings get one automatically, which is what makes the [outline](GLOSSARY.md#outline), in-page links and glossary links land.

## Source file

A script or configuration file — TypeScript, JavaScript, SCSS, shell, TOML, Rust, Python, SQL, GraphQL, a diff, a dotenv file, a Dockerfile and the rest. Leaftext draws one as its file name over a single [highlighted](GLOSSARY.md#syntax-highlighting) block. It opens when you choose it or follow a link to it, and stays out of the [library pane](GLOSSARY.md#library-pane), [vault search](GLOSSARY.md#vault-search), the [graph](GLOSSARY.md#graph-view) and the [pager](GLOSSARY.md#pager), so a folder of code does not become a library of it. See [Rendering](01-features/01-rendering.md#source-files).

## Speed Reader

A way of reading, toggled from the tray behind the [floating toolbar](GLOSSARY.md#floating-toolbar): the page dims back and bold anchors mark the start of each word, so your eye follows the path down instead of hunting for it. An [HTML file](01-features/01-rendering.md#html-files) drawn in its own frame is left as its author wrote it, and the switch is not offered there. See [Settings](01-features/05-settings.md#speed-reader).

## Sync button

The button that appears at the end of the [library pane](GLOSSARY.md#library-pane)'s Library row whenever there is work that has not reached GitHub, carrying the count. Absent when there is nothing to send. See [GitHub sync](GLOSSARY.md#github-sync).

## Syntax highlighting

Coloring a [code block](GLOSSARY.md#code-block) — and the whole [code view](GLOSSARY.md#code-view) — in the active [theme's](GLOSSARY.md#theme-family) own colors, so source looks like part of the app rather than a foreign editor dropped into it.

## Tab

One open document or [web page](GLOSSARY.md#web-tab), with its own [Back and Forward](GLOSSARY.md#back-and-forward) history, its own scroll position, and — for a document — its own edit buffer. Drag tabs to reorder them; `Ctrl+W` / `Cmd+W` closes one.

## Tag

A subject written as `#work` or `#work/reports` in a Markdown note's prose or `tags` field. Pressing one searches the active [vault](#vault); a parent includes its children. See [Tags](01-features/03-library.md#tags).

## Task list

A checkbox list — `- [ ]` and `- [x]`. The boxes are live: click one to tick it and it saves on the spot, even with editing locked. A table cell whose whole content is `[ ]` or `[x]` becomes a checkbox too.

## TEI

The XML markup scholarly editions, archives and field records are written in. Leaftext gives it its own reader — titles, front matter as a collapsed section, nested divisions, verse as quoted stanzas, endnotes as [footnotes](GLOSSARY.md#footnote). See [Rendering](01-features/01-rendering.md#tei-xml).

## Theme family

A palette plus its type and its [icon pack](GLOSSARY.md#icon-pack) — eleven ship: Amaranth, Arabica, Bloodleaf, Fern, Ginger, GitHub, Goldenrod, Halcyon, Nightshade, Pippin and Sage. Each has a light and a dark variant, chosen by [appearance](GLOSSARY.md#appearance). Its font is fetched from Google Fonts the first time you pick it. See [Themes](01-features/06-themes.md).

## Theme picker

The [bottom sheet](GLOSSARY.md#bottom-sheet) the palette button at the foot of the [library pane](GLOSSARY.md#library-pane) opens. Every [family](GLOSSARY.md#theme-family) is a card wearing its own colors and type, with the [appearance](GLOSSARY.md#appearance) control at the top and [Random](GLOSSARY.md#random) at the end.

## Token contract

The set of `--lt-*` color and type names every [theme family](GLOSSARY.md#theme-family) must fill. It is checked when the theme CSS is compiled at launch, so a theme missing one fails loudly instead of rendering with broken fallback colors.

## Typing help

Suggestions while you write in the [code view](GLOSSARY.md#code-view), answered from your own notes: `[[` lists them, `[[Note#` lists that note's headings, `](#` lists the open document's anchors, hovering a [wikilink](GLOSSARY.md#wikilink) previews it, and a broken link gets a wavy underline. The wand in the tray behind the [floating toolbar](GLOSSARY.md#floating-toolbar) turns it off.

## Undo

Stepping back through [inline edits](GLOSSARY.md#inline-editing), one at a time. An **Undo** button sits beside [Save](GLOSSARY.md#save) whenever there is a step to take back. A successful save clears the history, so undo never walks you below saved text. `Ctrl+Z` also answers a file you just deleted, while the message offering it back is still on screen — that one comes out of the Recycle Bin rather than out of the document.

## Unsaved marker

The dot beside a [tab](GLOSSARY.md#tab)'s name while its buffer differs from the file. It shares the corner with the close button, so a tab never changes size as the pointer crosses it.

## Untitled

What a [new document](GLOSSARY.md#new-document) is called before its first [save](GLOSSARY.md#save) — *Untitled 2* and so on when one is already open. The first save asks where to put it, and the tab takes the real name.

## Update bell

The bell in the [app bar](GLOSSARY.md#app-bar), there only when there is news: a spinning ring while the new version downloads, a green dot once a restart would install it. Clicking it opens one button — **Restart to update**. A check that found nothing, could not reach GitHub, was rate-limited, or found a release with no file this copy can install yet says nothing at all, because there is nothing you could do about any of it. See [Installation](02-installation.md#updates).

## Vault

A folder you have told Leaftext to treat as a library root. It is what [search](GLOSSARY.md#vault-search) and [GitHub sync](GLOSSARY.md#github-sync) work over, and what makes the [graph view](GLOSSARY.md#graph-view) bigger. Nothing is written into your folder — a vault is a row in Leaftext's own database. See [Library](01-features/03-library.md#vaults).

## Vault introduction

A short box at the top of the [library pane](GLOSSARY.md#library-pane)'s file list, shown once to a reader who has never made a [vault](GLOSSARY.md#vault): what a vault is, what it buys, and a button that picks the folder. Not a [bubble](GLOSSARY.md#bubble) — it stands until the thing is done rather than going the moment you point at it. Retired by picking a folder or by opening the [vault switcher](GLOSSARY.md#vault-switcher). See [Library](01-features/03-library.md#your-first-vault).

## Vault search

Name and content search across the active [vault](GLOSSARY.md#vault). Name matches rank first, content matches by how often the terms appear, with snippets; top 50. There is no index on disk — the text is read once and held in memory, so nothing can go stale against your files. With no vault the box is hidden rather than left to return nothing.

## Vault switcher

The button at the end of the [library pane](GLOSSARY.md#library-pane)'s Library row — a box, or a cloud once the [vault](GLOSSARY.md#vault) syncs. A mouse arriving on it opens the list and a press holds it open; touch and pen open it on the press. It lists your vaults, offers **New vault…** — a page of the kinds of vault: a folder, a cloned repository or a storage service — and opens each one's settings for renaming, repointing, removing, or connecting it to [GitHub](GLOSSARY.md#github-sync).

## Viewport indicator

The box on the [minimap](GLOSSARY.md#minimap) marking the part of the document you can currently see. Drag it to scroll; the point you grabbed stays under the cursor.

## Web address node

An `http` or `https` link drawn in the [graph view](GLOSSARY.md#graph-view) as a ring with a dot in it, labeled by its domain. Two documents citing one page share a single node. Clicking one opens your browser and leaves the map up.

## Web tab

A [tab](GLOSSARY.md#tab) showing a live web page instead of a document. Type an address or a search into a new tab to open one; it takes its name from the page, and Back, Forward and Refresh drive the page. See [Navigation](01-features/02-navigation.md#web-tabs).

## Wikilink

A `[[Note name]]` link, matched to a document by its filename or by one of its [aliases](GLOSSARY.md#alias). [Typing help](GLOSSARY.md#typing-help) completes them, previews them on hover, and underlines the ones that answer to nothing. In the [graph view](GLOSSARY.md#graph-view) they resolve across the whole [vault](GLOSSARY.md#vault).

## XML reader

How Leaftext reads any `.xml` file that is not [TEI](GLOSSARY.md#tei): from the shape of the tree rather than a schema. Elements holding elements become sections, elements holding values become aligned fields, repeated sibling records become a table, and tag names are read as words — so a sitemap, a feed or a config file reads as a page instead of tags. See [Rendering](01-features/01-rendering.md#any-xml).

## XP

Points earned for things you do in Leaftext, such as reading words, reaching a picture page or making a link. Each point fills the bar of the [Growth area](GLOSSARY.md#growth-area) that paid it and the bar of your overall [Grove level](GLOSSARY.md#grove-level). See [Your Grove](01-features/09-progress.md#see-xp-as-it-lands).
