# Files and formats

> Which files open directly?

Start with the file you have. Check the rows for individual formats before relying on conversion.

[Opens](#opens) · [EPUB books](#epub-books) · [Kiwix archives](#kiwix-archives) · [Office files](#office-files)

[How to read the marks](../05-compare.md#the-chart) · A question mark means the feature is unconfirmed.

## Opens

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| **Markdown files** | [✅][l-md] | [✅][o-formats] | [✅][t-files] | [❌][c-conv] |
| **Renders in a terminal** | [✅][l-prompt] | [❌][o-cli] | [❌][t-shell] | [❌][c-ebook-convert] |
| HTML pages | [✅][l-html] | [❌][o-formats] | [❌][t-seen] | [❌][c-faq] |
| XML files | [✅][l-anyxml] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| TEI editions | [✅][l-tei] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| JSON files | [✅][l-data] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| YAML files | [✅][l-data] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| INI config files | [✅][l-ini] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| CSV and TSV tables | [✅][l-csv] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Plain text files | [✅][l-plain] | [❌][o-formats] | [✅][t-files] | [❌][c-faq] |
| Saved email | [✅][l-eml] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Web archives | [✅][l-eml] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| **Word documents** | [✅][l-office] | [❌][o-formats] | [❌][t-pandoc] | [❌][c-faq] |
| Excel workbooks | [✅][l-office] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| PowerPoint decks | [✅][l-office] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| OpenDocument files | [✅][l-office] | [❌][o-formats] | [❌][t-pandoc] | [❌][c-faq] |
| **EPUB books** | [✅][l-epub] | [❌][o-formats] | [❌][t-pandoc] | [✅][c-viewer] |
| Kiwix archives (offline Wikipedia) | [✅][l-zim] | [❌][o-formats] | [❌][t-files] | [❌][c-faq] |
| TypeScript files | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| JavaScript files | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| JSON with comments | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| CSS stylesheets | [✅][l-css] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Stylesheets as pages | [✅][l-css] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Shell scripts | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| TOML config files | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Rust source files | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Python source files | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| SQL scripts | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Diff files | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Patches as diff cards | [✅][l-source] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Dotenv files | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| GraphQL schemas | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Docker build files | [✅][l-source] | [❌][o-formats] | [❌][t-seen] | [❌][c-seen] |
| Extensionless text files | [✅][l-rendering] | [❌][o-formats] | [✅][t-seen] | [❌][c-seen] |
| UTF-8, UTF-16, UTF-32 | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [✅][c-seen] |
| Keeps its encoding | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |

## EPUB books

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Book as one page | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Chapters in reading order | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-viewer] |
| Linked contents page | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-viewer] |
| Chapter headings from contents | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Title and author byline | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Pictures from the book | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-viewer] |
| SVG covers shown | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Publisher styles, your theme | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-viewer] |
| Small caps and superscripts | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Hidden parts stay hidden | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| No network on open | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | ? |
| Web and email links | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Book scripts never run | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Damaged book explained | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Encrypted book named | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Obfuscated fonts read | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Picture-heavy books drawn | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Outline, minimap, find, pager | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## Kindle books

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Kindle book as page | [✅][l-kindle] | [❌][o-seen] | [❌][t-seen] | [✅][c-viewer] |
| Locked book says why | [✅][l-kindle] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Kindle library titles | [✅][l-kindle] | [❌][o-seen] | [❌][t-seen] | ? |

## Kiwix archives

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Article with its pictures | [✅][l-zim] | [❌][o-formats] | [❌][t-files] | [❌][c-faq] |
| Links between articles | [✅][l-zim] | [❌][o-formats] | [❌][t-files] | [❌][c-faq] |
| Article found by title | [✅][l-zim] | [❌][o-formats] | [❌][t-files] | [❌][c-faq] |

## Book details

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| NCX and nav headings | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Publisher classes mapped | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Inline styles mapped | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Byline skips drop cap | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Empty chapters skipped | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| SVG covers kept | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Comic pages drawn once | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Books open on cover | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| First page at top | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Every chapter outlined | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-viewer] |
| Word counts in cards | [✅][l-hints] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Slide lists and tables | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Removed bullets drawn plain | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| OpenDocument list openings | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Cards only when cramped | [✅][l-tables] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Labels on bars | [✅][l-bars] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## Plain text

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Kept exactly as typed | [✅][l-plain] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Copy button | [✅][l-plain] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Offered, never default | [✅][l-plain] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## INI files

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Sections as headings | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Keys as labels | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Clickable link values | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Comments shown in source | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| First equals sign splits | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Title key heads page | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Repeated keys in order | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Keys keep their spelling | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Edit keys in place | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Saved as written | [✅][l-ini] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## Source files

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| File name heading | [✅][l-source] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Theme syntax colors | [✅][l-source] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Language badge shown | [✅][l-source] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Copy button | [✅][l-source] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Kept out of search | [✅][l-source] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## XML

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Any XML document | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| TEI found by content | [✅][l-tei] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Plists, XHTML, DocBook | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Parse errors located | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Fields as labels | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Records as tables | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Elements as sections | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Tag names as words | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| URLs become links | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Sitemaps as tables | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| RSS and Atom feeds | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Maven POM files | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| File name as title | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Comments fold open | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Comments editable in place | [✅][l-anyxml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## TEI

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Main and long titles | [✅][l-tei] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Sanskrit titles italicized | [✅][l-tei] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Front matter folded | [✅][l-tei] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Divisions as headings | [✅][l-tei] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Verse stanzas quoted | [✅][l-tei] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Endnotes as footnotes | [✅][l-tei] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Cross-references linked | [✅][l-tei] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## JSON and YAML

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Data as a page | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Keys as labels | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Record lists as tables | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Nested keys as sections | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Keys read as words | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Title key heads page | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Keys in file order | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Numbers kept as written | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| JSON comments allowed | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| YAML anchors and aliases | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| YAML merge keys | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Multi-document YAML table | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Alias bombs refused | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Parse errors name line | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Deep nesting refused | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Edit JSON values | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Edit YAML values | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| YAML schema checks | [✅][l-yaml-schemas] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## HTML pages

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Page's own CSS | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Own dark theme kept | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Tab uses page title | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| No scripts or forms | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Network addresses blocked | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Own folder only | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Find and outline inside | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Select and follow links | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Exports whole page | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Mermaid inside HTML | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Scroll kept across tabs | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Source edits redraw live | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Hidden panels stay hidden | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Saved pages keep theme | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Sprite icons drawn | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## Email

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Subject as heading | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Addresses as mail links | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| HTML body sanitized | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Plain body with links | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Inline images shown | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Attachments with sizes | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Routing headers hidden | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| No network reached | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Mail forms dropped | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Any legacy charset | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Edit mail in place | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Exact editable ranges | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Controls dropped whole | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Images from cid parts | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Readable attachment sizes | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Line endings kept | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Eight-bit legacy bodies | [✅][l-eml] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## Office files

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Word headings and paragraphs | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Eight bullet levels | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Word tables drawn | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Every sheet as table | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Every slide drawn | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Master slide bullets | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Untitled slides titled | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Presentation builds | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Macros never run | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Oversized parts refused | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Only words written back | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Styles and comments kept | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Type on first sheet | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Accent bar marks typing | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Type in Word paragraphs | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Type in spreadsheet cells | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Edit slides where drawn | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Part XML in source | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Choose source slide/sheet | [✅][l-office-editing] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| No sign-in needed | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| One zip reader | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Every zip member kind | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Unpacked only when read | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Oversized members refused | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Untouched parts copied exactly | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Word numbering read | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Removed bullets drawn plain | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Repeated cells capped | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Layout and master bullets | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Picture bullets drawn | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Titles from placeholders | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Excel shared strings | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Cells saved inline | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## Encodings

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Byte order marks | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Both byte orders | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Mark kept on save | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Windows-1252 fallback | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Binary files refused | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Unknown extensions named | [✅][l-enc] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Invisible marks handled | [✅][l-enc] | [✅][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Four-byte marks first | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Zero byte means binary | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Extensionless files tested | [✅][l-rendering] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Unsavable characters named | [✅][l-enc] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Unreadable file explained | [✅][l-enc] | [❌][o-seen] | [✅][t-seen] | [❌][c-seen] |

## Safety

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| YAML bomb refused early | [✅][l-data] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Zip bombs refused | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | ? |
| Columns past XFD refused | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Rows capped at 16,384 | [✅][l-office] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Encrypted books named | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [✅][c-seen] |
| Book paths contained | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | ? |
| Books size-capped | [✅][l-epub] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Fallback chains bounded | [✅][l-rendering] | [❌][o-seen] | [❌][t-seen] | ? |
| Saved-page SVG icons | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

## How formats are read

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| XHTML read as page | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Own Markdown extensions | [✅][l-summary] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Bare addresses linked | [✅][l-autolinks] | [✅][o-ofm] | [✅][t-md] | [❌][c-seen] |
| Footnotes numbered by use | [✅][l-footnotes] | [✅][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Picture sizes from headers | [✅][l-images] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| False sizes ignored | [✅][l-images] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Alt text on hover | [✅][l-images] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Drive paths in links | [✅][l-autolinks] | [✅][o-seen] | [✅][t-seen] | [❌][c-seen] |
| Frontmatter problems said once | [✅][l-frontmatter] | [✅][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Unknown cssclasses named | [✅][l-frontmatter] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Colors stamped after sanitizing | [✅][l-badges] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Only note- classes | [✅][l-inline-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Pages keep theme attributes | [✅][l-html] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Wiki link length capped | [✅][l-wiki] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Terminal rendering | [✅][l-prompt] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Books by chapter, printed | [✅][l-prompt-book] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Math printed as symbols | [✅][l-prompt] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

[l-rendering]: ../01-features/01-rendering.md
[l-summary]: ../01-features/01-rendering.md#summary
[l-md]: ../01-features/01-rendering.md#markdown
[l-html]: ../01-features/01-rendering.md#html-files
[l-anyxml]: ../01-features/01-rendering.md#any-xml
[l-tei]: ../01-features/01-rendering.md#tei-xml
[l-data]: ../01-features/01-rendering.md#data-files-json-and-yaml
[l-yaml-schemas]: ../01-features/07-editing.md#yaml-schemas
[l-ini]: ../01-features/01-rendering.md#ini-files
[l-csv]: ../01-features/01-rendering.md#csv-files
[l-plain]: ../01-features/01-rendering.md#plain-text-files
[l-eml]: ../01-features/01-rendering.md#email-eml
[l-office]: ../01-features/01-rendering.md#office-and-opendocument-files
[l-office-editing]: ../01-features/07-editing.md#code-view
[l-epub]: ../01-features/01-rendering.md#epub-books
[l-kindle]: ../01-features/01-rendering.md#kindle-books
[l-zim]: ../01-features/01-rendering.md#kiwix-archives
[l-source]: ../01-features/01-rendering.md#source-files
[l-css]: ../01-features/01-rendering.md#css-files
[l-enc]: ../01-features/01-rendering.md#file-encodings
[l-tables]: ../01-features/01-rendering.md#tables
[l-bars]: ../01-features/01-rendering.md#bars-leaf-extension
[l-badges]: ../01-features/01-rendering.md#badges-leaf-extension
[l-autolinks]: ../01-features/01-rendering.md#links-and-autolinks
[l-footnotes]: ../01-features/01-rendering.md#footnotes
[l-images]: ../01-features/01-rendering.md#images
[l-frontmatter]: ../01-features/01-rendering.md#frontmatter
[l-inline-html]: ../01-features/01-rendering.md#inline-html
[l-wiki]: ../01-features/01-rendering.md#wiki-links
[l-prompt]: ../01-features/01-rendering.md#reading-at-a-prompt
[l-prompt-book]: ../01-features/01-rendering.md#a-book-a-chapter-at-a-time
[l-hints]: ../01-features/02-navigation.md#link-hints
[o-formats]: https://obsidian.md/help/file-formats
[o-cli]: https://obsidian.md/help/cli
[o-ofm]: https://obsidian.md/help/obsidian-flavored-markdown
[t-files]: https://support.typora.io/File-Management/
[t-shell]: https://support.typora.io/Use-Typora-From-Shell-or-cmd/
[t-pandoc]: https://support.typora.io/Install-and-Use-Pandoc/
[t-md]: https://support.typora.io/Markdown-Reference/
[c-viewer]: https://manual.calibre-ebook.com/viewer.html
[c-faq]: https://manual.calibre-ebook.com/faq.html
[c-conv]: https://manual.calibre-ebook.com/conversion.html
[c-ebook-convert]: https://manual.calibre-ebook.com/generated/en/ebook-convert.html
[c-seen]: ../05-compare.md#calibre
[o-seen]: ../05-compare.md#obsidian
[t-seen]: ../05-compare.md#typora
