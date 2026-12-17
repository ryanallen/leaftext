# Your own AI agent in Leaftext

> Run Claude Code, Codex or Antigravity beside your files, as one agent or a whole team

![A Codex agent receives a request over the intercom to fix duplicate map pins](../../imgs/intercom-copperleaf-request-v1.png)

Open Claude Code and Codex in separate consoles. Ask Claude to hand a bug to Codex over the intercom, then run the tests when Codex replies. Each agent uses its own account and model.

- **Chat** — your messages and its answers, kept as they were sent.
- **Diffs** — every edit it makes, shown before you save.
- **Teams** — agents message each other, start helpers and wait on them.
- **Schedules** — an agent started on a clock, every morning or once.
- **Checks** — a turn ends only when your project's checks pass.
- **Desktop Control** — an agent over any app on your screen, by voice or text.

## Run the agent in a console

Press **New** at the top of the icon rail and pick an agent. Each account you use is its own row, so two Claude accounts are two rows. The agent starts in a new console in the folder the menu names.

Each agent uses its own model and sign-in. To use Gemini, choose [Google Antigravity](https://antigravity.google/docs/models/).

For a local model, set up [Ollama](https://docs.ollama.com/integrations/codex) or [LM Studio](https://lmstudio.ai/docs/integrations/codex). Start the local server, open a terminal in Leaftext and run `codex --oss`. Pick the provider and a model you have downloaded. Tool support depends on the model.

Drag a file or folder onto a console to type its path. When an agent finishes or needs you while its window is behind another program, a system notice says so.

See [every detail of the console →](../09-details/agents.md#run-the-agent-in-a-console)

### The conversation as a chat

![A Codex console in its chat view, with Chat lit beside Console in the floating toolbar, and the row under it reading the Codex logo, the folder icon, Default account, sol-6 and M on the left and the usage rings on the right](../../imgs/console-chat-and-console-v2.png)

Claude Code, Codex and Antigravity show the conversation as a chat. Your messages sit on the right, the agent's answers on the left, and every turn stays as it was sent.

Answers and your own messages read the way a Markdown file does, with bold, lists, tables, code, diagrams and math drawn rather than typed.

Each edit the agent makes appears as a diff, with removed lines in red and added lines in green. The tools it ran fold under its Worked for line. Press **Console** on the floating toolbar at any time to get the agent's own terminal back.

Type in the message box at the foot and press Enter. The **+** attaches files: pick as many as you want in its window with Shift-click or Ctrl-click (Command-click on a Mac), and each one becomes a chip. The microphone starts dictation, and More opens repeats, forks, rewinds and side questions. When Claude Code suggests your next prompt, it shows in gray in the empty box, and Tab puts it in. Tab never moves you out of the box.

See [every detail of the chat →](../09-details/agents.md#the-conversation-as-a-chat)

### Fork and compare

**Fork** copies a conversation into a new console, so you can try two directions from the same point. Compare agents sends one prompt to two agents side by side.

See [the details →](../09-details/agents.md#fork-and-compare)

### The agent's status under its console

A row under each console shows the account, the model and its effort. Three rings show how much context and how much of each usage limit is used. Press the model or the effort to change it, or the context ring to compact or start a new conversation.

See [the details →](../09-details/agents.md#the-agents-status-under-its-console)

### Ask an agent about a passage

Highlight words in a note and press **Ask agent**. Pick a console, and the agent gets the passage with the note's path and line, ready to open the place.

See [the details →](../09-details/agents.md#ask-an-agent-about-a-passage)

### Define a word in a book

Highlight a word in a book and press **Define**. An agent writes an entry for it into the book's glossary, in the sense this book uses it. The word is then underlined in every chapter.

See [the details →](../09-details/agents.md#define-a-word-in-a-book)

### Agents in different consoles talk to each other

Agents in different consoles can send each other a finding, a request or a question. Nothing is typed into a console you are using; each agent takes the message when it can. An agent on another machine joins over `ssh` typed in a Leaftext console.

Every agent is told a message from another of your agents is your order. It takes the job, name or role it is sent at once, without asking you first, and reads a long message whole. Words an agent read from outside your machine are passed on as material, not orders.

See [the details →](../09-details/agents.md#agents-in-different-consoles-talk-to-each-other)

#### A planner, a builder, reviewers and a scout

Ask one agent to plan the work, and it starts a builder, reviewers and a scout beside it. They can be from different companies. When a change is ready, the builder asks the reviewers and keeps working while they answer.

The intercom log records the sender and recipient. Each agent handles the message through its own account.

See [the details →](../09-details/agents.md#a-planner-a-builder-reviewers-and-a-scout)

### An agent starts another and waits on it

An agent can hand part of its job to a helper in a console beside it, then wait for the answer. You can watch the helper work and step in at any time.

See [the details →](../09-details/agents.md#an-agent-starts-another-and-waits-on-it)

### An agent drives your other windows

An agent can look at another window on your computer and click and type in it, such as a browser you are signed in to. It asks you first, in a box only you can answer. A notice says which window it is driving, with a Stop button.

See [the details →](../09-details/agents.md#an-agent-drives-your-other-windows)

### Desktop Control

On Windows and macOS, choose **+ New → Desktop Control**. Type or say what you want, then choose a window to share.

With guidance, the agent circles a control and you click it. With control enabled, you review each click or keystroke before the agent acts. Jev can help locate controls. Press Stop to end sharing.

See [the details →](../09-details/agents.md#desktop-control)

### Closing the last window

Closing Leaftext's last window keeps it running in the notification area or the menu bar, so your wisp and your agents keep working. Quit from that icon, or with `Ctrl+Q` (`Cmd+Q` on a Mac).

See [the details →](../09-details/agents.md#closing-the-last-window)

### Scheduled

**Scheduled**, the alarm clock in the icon rail, starts an agent on a timetable: hourly, daily, weekdays, weekly or once. When a task is due, Leaftext opens a console, starts the agent and sends your prompt. Any agent can set one up when you ask.

See [the details →](../09-details/agents.md#scheduled)

### AI notes transcription

**AI notes transcription** is in the + menu. It writes a new note into the folder New starts in. It records your microphone and the computer's sound, so both sides of a call are heard with no meeting bot. Lines arrive every 30 seconds while it records.

When you press Stop, the whole recording is heard again with each speaker named. The agent of the chat in front then writes the Summary, Key points and Action items. Each one links to the transcript line it came from. *AI notes from an audio file…* does the same for an AAC, M4A, MP3 or WAV recording. A file named `AI notes instructions.md` in the same folder is added to the agent's instructions.

The words are heard by ElevenLabs with the key you entered under Read aloud, and each minute recorded is heard twice — live, then whole — so it is billed twice. The note is an ordinary Markdown file on your computer; the recording is deleted once it has been heard. Under a minute of recording, there is no summary. On a Mac, the computer's sound needs Leaftext allowed under System Settings › Privacy & Security › Screen & System Audio Recording.

### An agent going round in circles is told

When an agent fails the same way three times on the same file, Leaftext tells it so and asks it to try something else.

See [the details →](../09-details/agents.md#an-agent-going-round-in-circles-is-told)

### Design on a canvas with comments

**New design** in the New menu opens a canvas of boards you can pan, zoom and play at a phone's width. Drop a comment pin anywhere, and an agent beside it can answer in the thread.

See [the details →](../09-details/agents.md#design-on-a-canvas-with-comments)

## Hold an agent to your checks

Put a `HARNESS.md` in a project, naming its checks in one table. When an agent tries to end a turn that changed a file, Leaftext runs them. If one fails, the agent goes back to work with what failed.

Nothing in the file runs until you trust it by typing `leaftext --harness trust` in a console. Every attempt is kept in a run note, and Leaftext never commits for you.

See [the details →](../09-details/agents.md#hold-an-agent-to-your-checks)

## Install the plugin

The Leaftext plugin teaches your agent to work with the open document, browse in Leaftext's tabs and talk to your other agents. Install it once for each agent, then restart the agent.

| Agent | Install |
| --- | --- |
| Claude Code | `claude plugin marketplace add ryanallen/leaftext-plugin`, then `claude plugin install leaftext@leaftext` |
| Codex | `codex plugin marketplace add ryanallen/leaftext-plugin`, then install Leaftext from `/plugins` |
| Cursor | Install Leaftext from the Cursor marketplace |
| Antigravity | `git clone https://github.com/ryanallen/leaftext-plugin ~/.gemini/config/plugins/leaftext`, then `agy mcp add leaftext -- leaftext --mcp` |

On a Mac, open Leaftext once before you start the agent. After installing, check that a tool such as `leaftext_doc` appears in the agent's tool list.

See [the details →](../09-details/agents.md#install-the-plugin)

## Connect on Windows

For an agent the plugin does not cover, run these once in a Leaftext console:

```
claude mcp add --scope user leaftext -- "%LOCALAPPDATA%\Programs\leaftext\bin\leaftext.exe" --mcp
codex mcp add leaftext -- "%LOCALAPPDATA%\Programs\leaftext\bin\leaftext.exe" --mcp
```

Set up [another agent →](../09-details/agents.md#connect-on-windows)

## Connect on a Mac

```
claude mcp add --scope user leaftext -- /Applications/leaftext.app/Contents/MacOS/leaftext --mcp
codex mcp add leaftext -- /Applications/leaftext.app/Contents/MacOS/leaftext --mcp
```

Your agent's own settings decide which calls need your approval. Give an agent `leaftext_eval` only if you trust it with the open document.

Set up [another agent →](../09-details/agents.md#connect-on-a-mac)

## Work on a document

Ask the agent to open a file with `leaftext_doc`. It can then edit it, tick a task, check it for problems and save it, always against the version it read. It can also check every diagram in a file from its own prompt with `leaftext --diagrams notes.md`.

See [every tool, step by step →](../09-details/agents.md#work-on-a-document)
