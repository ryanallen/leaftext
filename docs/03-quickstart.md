# Quickstart

> Open a note, change a line and find it again

Use an existing Markdown note or [try the sample](#try-it-on-this-file). If you need the app, [install Leaftext](02-installation.md#install) first.

## The five minutes

[Open a note](#1-open-a-file), [find a section](#jump), then [edit and save](#4-edit-a-line). To try the same task with an agent, choose **New** and [start a chat](01-features/10-agents.md#run-the-agent-in-a-console).

## 1. Open a file

Press `Ctrl+O` on Windows or `Cmd+O` on Mac. Choose a note or drag it into the window.

![The Leaftext home screen with a dotted leaf above the heading, the Choose file, New document and Add your notes folder buttons, and an empty recent files area below](../imgs/dotted-leaf-app-round4-rest-v2.png)

The home screen lists [recent files](01-features/02-navigation.md#recent-files). Mark a file as a [favorite](01-features/02-navigation.md#favorites) to keep it nearby.

## 2. Know what you are looking at

![The whole Leaftext window at once: the app bar with its tab strip across the top, the library pane at left holding the document's headings, the rendered page in the middle, the minimap rail at right, and the floating toolbar over the foot of the page](../imgs/ui-tour-v2.png)

### The app bar, across the top

| Control | What it does |
| --- | --- |
| Leaf | Return to the home screen |
| Library | Show folders or an outline |
| Back and Forward | Retrace your steps |
| Vault picker | [Browse your folders](01-features/03-library.md#the-vault-picker) |
| Tabs | Switch between open documents |
| Page header: Open, Export | Open a file or [export a copy](01-features/02-navigation.md#export-the-page) |

### The page itself

The outline on the left lists headings. The minimap on the right shows your position in the file.

### The floating toolbar, over the foot of the page

Use Read for the formatted page, Source for the underlying text and Graph for links between notes. If editing is locked, [unlock the view](01-features/07-editing.md#the-padlock) first.

## 3. Move around

### A second tab

Press `Ctrl+O` / `Cmd+O` again. Leaftext opens the next file in a new tab instead of replacing the current one. Each tab keeps its own history and its own place in the document.

### A link, without leaving the page

Hold `Ctrl` (`Cmd` on macOS) and click a link, or click it with the middle button. It opens in a tab behind the one you are reading, so you keep your place. Right-click a link for [more ways to open it](01-features/02-navigation.md#opening-a-link-in-a-new-page).

### Jump

Click a heading in the [outline](01-features/02-navigation.md#outline), or click a spot in the [minimap](01-features/04-minimap.md). That jump is added to scroll history, so Back takes you to the previous reading position.

### Shortcuts worth knowing

| Action | Windows | Mac |
| --- | --- | --- |
| Open | `Ctrl+O` | `Cmd+O` |
| Save | `Ctrl+S` | `Cmd+S` |
| Undo | `Ctrl+Z` | `Cmd+Z` |
| Close tab | `Ctrl+W` | `Cmd+W` |

For more, see [keyboard shortcuts](01-features/02-navigation.md#shortcuts).

## 4. Edit a line

Documents open locked, so a stray click never changes a file. Open the [padlock](01-features/07-editing.md#the-padlock) on the floating toolbar, then click into any sentence and type. The page [edits in place](01-features/07-editing.md#inline-editing-the-reading-view) and the green **Save** button appears. Leaftext remembers the padlock, so you do this once.

- Highlight words for a [format bar](01-features/07-editing.md#the-format-bar). Copy, highlight, annotate and [comment](01-features/07-editing.md#comments) are on it whether the page is locked or not.
- Use the handle and plus in the left [margin](01-features/07-editing.md#the-block-gutter) to drag a block or [add one](01-features/07-editing.md#adding-a-block).
- For the raw source instead, click the code-brackets button on the toolbar. It has a padlock of its own, so unlocking the page does not open the file's text.
- To start from nothing, press **New** at the top of the icon rail for a [new document](01-features/07-editing.md#new-document); its first save asks where to put it.

Checkboxes are the exception to the padlock: a `- [ ]` box is clickable either way, and ticking it saves on the spot.

The [Editing](01-features/07-editing.md) page covers the whole flow.

## 5. Come back to it

Close the last tab and you will land on the home screen again, where [recent files](01-features/02-navigation.md#recent-files) are listed for quick reopening. To keep a whole folder within reach instead, name it a [vault](01-features/03-library.md#vaults) — then the [library pane](01-features/03-library.md) browses it, [search](01-features/03-library.md#search) covers it, and the [graph](01-features/03-library.md#graph) maps it.

## Try it on this file

Save this as `demo.md` and open it:

~~~md
# Demo

## Checklist

- [x] Open file
- [ ] Read docs

> [!NOTE]
> This is a callout.

```rust
fn main() {
    println!("Leaftext");
}
```
~~~

That single file lets you verify headings, task lists, callouts, and syntax highlighting.

## Next

- [Rendering](01-features/01-rendering.md) for supported syntax and examples
- [Navigation](01-features/02-navigation.md) for tabs, history, and live reload
- [Library](01-features/03-library.md) for [vaults](01-features/03-library.md#vaults), search, and [GitHub sync](01-features/03-library.md#github-sync)
- [Editing](01-features/07-editing.md) for the whole writing flow
