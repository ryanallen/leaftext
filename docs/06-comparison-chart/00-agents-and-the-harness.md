# Agents and the harness

> How document apps work with agents

This table compares document tools. For Claude Desktop, Codex, Pi and other agents, use the [agent app comparison](../05-agent-apps.md).

[How to read the marks](../05-compare.md#the-chart)

## Built for agents

| Feature | Leaftext | Obsidian | Typora | Calibre |
| --- | --- | --- | --- | --- |
| Agent reaches document | [✅][l-agent] | [✅][o-cli] | [❌][t-seen] | [❌][c-seen] |
| Run page scripts | [✅][l-agent] | [✅][o-cli] | [❌][t-seen] | [❌][c-seen] |
| Read document source | [✅][l-agent] | [✅][o-cli] | [❌][t-seen] | [❌][c-seen] |
| Splice with fingerprint | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Tick tasks by place | [✅][l-agent] | [✅][o-cli] | [❌][t-seen] | [❌][c-seen] |
| Save through page | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Check a document | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Export to named path | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Play pointer gestures | [✅][l-agent] | [✅][o-cli] | [❌][t-seen] | [❌][c-seen] |
| Quit like closing | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agent on a timetable | [✅][l-agent-schedule] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Local question pipe | [✅][l-agent] | [✅][o-cli] | [❌][t-seen] | [❌][c-seen] |
| Close ends reliably | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agents edit documents | [✅][l-agent] | [✅][o-cli] | [❌][t-seen] | [❌][c-seen] |
| Agents tick tasks | [✅][l-agent] | [✅][o-cli] | [❌][t-seen] | [❌][c-seen] |
| Over forty agent tools | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Written agent workflow | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Untitled saves refused | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Drawings described to agents | [✅][l-agent] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| **Agents message each other** | [✅][l-agent-tell] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agents start agents | [✅][l-agent-start] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Helpers ask their starter | [✅][l-agent-start] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Remote agents join | [✅][l-agent-tell] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agents drive other windows | [✅][l-agent-drive] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agent over any app | [✅][l-desktop-control] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Ask agent about passage | [✅][l-agent-passage] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Circling agent warned | [✅][l-agent-circle] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agent plugin install | [✅][l-agent-plugin] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| **Bot answers in Slack** | [✅][l-wisp] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Bot answers in Discord | [✅][l-wisp] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Bot hears voice notes | [✅][l-wisp] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Bot answers in iMessage | [✅][l-wisp] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Strangers need a code | [✅][l-wisp] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Keeps running when closed | [✅][l-agent-close] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agents held to checks | [✅][l-agent-harness] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Drop paths into console | [✅][l-agent-drop] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Pick agent start folder | [✅][l-agent-drop] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agent conversation as chat | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Markdown in agent answers | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agent needs-you notice | [✅][l-agent-drop] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Send waiting message now | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Chat or terminal switch | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Choose agent's folder | [✅][l-agent-folder] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Formatting hidden in diffs | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Folded diff lines open | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Moved lines drawn once | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Prompt held over chat | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Prompts at clock times | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Send when limit resets | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Awake while agents work | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Sessions saved as notes | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Why changes were made | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Checks learn from sessions | [✅][l-agent-harness] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Design canvas with comments | [✅][l-agent-canvas] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Speak a prompt | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Files changed this turn | [✅][l-agent-fork] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Hand turn to agent | [✅][l-agent-fork] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Fork a conversation | [✅][l-agent-fork] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Ask two agents | [✅][l-agent-fork] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Code formatting hidden | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Diff change kind | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Saved prompts | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Search prompts sent before | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Agent's tool servers | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |
| Open agent rules | [✅][l-agent-chat] | [❌][o-seen] | [❌][t-seen] | [❌][c-seen] |

[c-seen]: ../05-compare.md#calibre
[l-agent-canvas]: ../01-features/10-agents.md#design-on-a-canvas-with-comments
[l-agent-chat]: ../01-features/10-agents.md#the-conversation-as-a-chat
[l-agent-circle]: ../01-features/10-agents.md#an-agent-going-round-in-circles-is-told
[l-agent-close]: ../01-features/10-agents.md#closing-the-last-window
[l-agent-schedule]: ../01-features/10-agents.md#scheduled
[l-agent-drive]: ../01-features/10-agents.md#an-agent-drives-your-other-windows
[l-desktop-control]: ../01-features/10-agents.md#desktop-control
[l-agent-drop]: ../01-features/10-agents.md#run-the-agent-in-a-console
[l-agent-folder]: ../01-features/10-agents.md#the-agents-status-under-its-console
[l-agent-fork]: ../01-features/10-agents.md#fork-and-compare
[l-agent-harness]: ../01-features/10-agents.md#hold-an-agent-to-your-checks
[l-agent-passage]: ../01-features/10-agents.md#ask-an-agent-about-a-passage
[l-agent-plugin]: ../01-features/10-agents.md#install-the-plugin
[l-agent-start]: ../01-features/10-agents.md#an-agent-starts-another-and-waits-on-it
[l-agent-tell]: ../01-features/10-agents.md#agents-in-different-consoles-talk-to-each-other
[l-agent]: ../01-features/10-agents.md
[l-wisp]: ../01-features/05-settings.md#your-wisp
[o-cli]: https://obsidian.md/help/cli
[o-seen]: ../05-compare.md#obsidian
[t-seen]: ../05-compare.md#typora
