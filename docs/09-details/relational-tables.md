# Relational tables in detail

> Record keys, linked rows and views

Start with a Markdown table. Use its first column to identify each record, then link to that record from another note.

[Relational tables guide](../01-features/08-relational-tables.md) · [Views, sort and filter](#views-sort-and-filter) · [Relations](#relations) · [Linked rows](#show-a-row-in-another-note) · [Editing](#editing-a-relational-table)

## Overview

A [relational table](../GLOSSARY.md#relational-table) uses ordinary [GitHub Flavored Markdown](../GLOSSARY.md#gfm). Each row has a key. A link to that key connects two records.

- Leaftext adds the view while you read, in the desktop app, on a published site and in an embedded document.
- It never moves your records into a separate database, and never makes a companion file.

## Open a relational table

Point at a [table](../01-features/01-rendering.md#tables) with a header row and at least two body rows. A quiet bar appears above it with **Table**, **Cards**, **Sort**, **Filter** and **Describe**, centered over the table, and the copy and whole-window buttons at the same bar's right end. The layout on screen is marked.

A smaller table stays an ordinary table, with only those two buttons in the bar.

![A reading-list table in the page with its bar above it: Table and Cards with Table marked, then Sort, Filter and Describe, and the copy and whole-window buttons at its right end, over a table of id, title, author, status, pages, read and due columns whose author cells are green links](../../imgs/relational-table-bar-v5.png)

The view works from the values already in the table. Leaftext recognizes numbers, ISO dates, task checkboxes, short repeated values, lone images and links to another table. A column it cannot recognize stays text.

## Views, sort and filter

**Table** is the Markdown table as written. **Cards** shows one card per record, as many side by side as the page holds.

A card is led by its title. That is the first column where it reads as a name, or the first column of words where it holds an address or a rank. **Card fields**, beside **Cards**, picks the title and the picture for as long as the document stays open.

![The same records as a grid of cards two across, each led by its title with its id, author, status, pages, read and due listed under it, and Cards marked in the bar with a Card fields button beside it](../../imgs/relational-cards-v4.png)

A view you set stays set while the document is open, including when the file changes underneath. Editing a cell or another program writing the file redraws the page. The layout, sort, filters and chosen fields come back with it, and a changed record is drawn as it now reads.

Adding or deleting a table above the one you are on is the exception. The view belongs to a table's place in the document, and your table is no longer at that place, so it returns as an ordinary table.

Sorting, filtering and changing the layout only change what is drawn. They write no file, setting or saved view, and reopening the document restores the table as written. Sorting from a cell's right-click menu in [Editing](../01-features/07-editing.md#editing-a-table) is different: that action deliberately reorders the file.

Sort a column once for ascending order, again for descending order and a third time to restore the file's order. Numbers, ISO dates and task checkboxes sort by their values; other columns sort as words. A filter offers a value list for a short-choice column, a range for a number or date, and words for other columns.

More than one filter can apply at once. Filtering hides excluded records in every view, including cards, while keeping them in the file. Clear the filter to show them again.

## Relations

A Markdown link in a cell can point to a row in another table. For example, `[Le Guin](../01-features/authors.md#le-guin)` points to the row whose first-column value is `le-guin` in `authors.md`.

The row can be in any table of that note, so a note keeping two lists can be pointed into either. Where two of its tables share a first-column value, the relation lands on the first, the same row the link opens on.

The link continues to open normally in GitHub, Obsidian and other Markdown readers; Leaftext adds the row lookup when it can read the target.

A relation is labeled by the target row's name. Where the first column is written as words — `| Name | Born |` with `Le Guin | 1929` — the name is that first cell, so the link above reads Le Guin. Where the first column is written as its own address — `| id | Name |` with `le-guin | Ursula K. Le Guin` — the label is the next filled cell, Ursula K. Le Guin.

The same name is shown when you point at the relation, offered in a relation cell's picker, and listed in a column that shows which rows point back.

Point at the relation to see the row it found. Press it to open the target file on that row: the first row whose first cell matches the address, unless a heading of that name comes first. A red relation means the target row is not there.

A dashed gray relation means the target file is outside the set Leaftext has read, so it may still contain the row.

## Show a row in another note

Write a link to a row alone on its own line, such as `[why-1](../01-features/made-with.md#why-1)`, and Leaftext draws the row's words in its place. It uses the same next filled cell a relation is labeled with, in the note's body text.

Edit the row in its table and save, and every open note that shows it redraws with the new words, keeping your place. Nothing is copied into the note; the file still holds the link, so GitHub, Obsidian and other readers show a working link to the row.

Point at the words to see where they come from, and press them to open the table on that row. A link with other words beside it, inside a list or a table cell, or to a heading rather than a row stays a link. A note shows rows from at most 16 other files.

## Describe a table

You do not have to set up a relational table. If Leaftext guesses a column wrong, press **Describe**. It writes an optional `leaf:table` HTML comment directly above the table with the type, key or relation correction. The comment is hidden in Leaftext, GitHub, Obsidian and VS Code; a malformed comment is ignored rather than partly applied.

## Editing a relational table

Open the [reading-view padlock](../01-features/07-editing.md#the-padlock) to edit. A date, a value from a short list or a relation can open a picker instead of a caret. Each action writes only the cell that changed and is one Undo step.

### Point at a row without typing its address

Press an empty cell in a column that holds only relations or nothing yet.

A menu opens under the cell with a search box. Type part of a name, and matching rows from every table in the vault are listed under the notes they come from. Outside a vault, it searches the notes around this one.

Pick one and the cell becomes a link to that row, written relative to this note so it opens anywhere. Press Enter without picking a row to type the words into the cell instead, or Escape to leave it.

A cell already holding a relation opens that row when pressed, and never opens the search box. Middle-click or `Ctrl`-click it (`Cmd`-click on a Mac) to open it as a page behind.

To point words already written at a row, select them and press the link button on the format bar. That works for a cell of plain words or a phrase in a paragraph. Type part of a name instead of an address and the same rows are listed under the box; pick one to link the words to it.

An address typed or pasted into the box is written as it always was.

## On a published site and in an embed

The same bar works on a Leaftext site published to the web, and on a document embedded in another product. **Table**, **Cards**, **Sort**, **Filter** and **Describe** all work as in the desktop app.

A published site resolves relations only among the pages it serves. A link to a row on another page of the site becomes a relation. A link to a page the site does not publish reads as a red relation, since that page is not there.

A site reads at most 64 pages for one table, and a relation into a page past that reads as a dashed gray relation rather than a broken one. A row shown in a note is fetched from the site before the page is drawn; a row in a page the site does not serve stays a link.

An embedded document holds only itself, so it reads no other document: its link columns stay ordinary links, and every other view, sort and filter works as usual.

The search box listing rows from other notes belongs to the desktop app. On a site or in an embed, the menu offers the rows the column already points into, and typed words filter those.
