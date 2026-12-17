# Compare agent apps

> Which apps let your agents work together?

In Leaftext, Claude Code can ask Codex to fix a bug and Antigravity to review the change. The table shows who can exchange messages in each app and when you need a plugin.

Select an answer to read its source. Each column lists examples across the named products. Some require a particular plan or platform.

## At a glance

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| **Agent messaging** | [Claude Code, Codex and Antigravity](01-features/10-agents.md#agents-in-different-consoles-talk-to-each-other) | [Pi sessions via plugin](https://pi.dev/packages/pi-intercom) | [Claude Code sessions](https://code.claude.com/docs/en/cross-session-messaging) | [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) | [Same Grok session](https://docs.grok.com/build/features/agent-messaging) | [Hermes agents](https://hermesagent.com/docs/user-guide/bot-mode) |
| **Control desktop apps** | [Approve each click](01-features/10-agents.md#desktop-control) | [Computer Use plugin](https://pi.dev/packages/%40amaster.ai/pi-computer-use) | [Approve each app](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork) | [Approve each app](https://learn.chatgpt.com/docs/computer-use) | [Self-hosted worker](https://docs.grok.com/build/agents-window/cloud-agent/self-hosted/computer-use) | [Desktop driver](https://hermesagent.com/docs/user-guide/features/computer-use) |
| **Chat integrations** | [Discord, Slack, iMessage*](01-features/05-settings.md#your-wisp) | [Discord and Slack plugin](https://pi.dev/packages/%40gamalan/pi-gateway) | [Slack via Claude Tag](https://claude.com/docs/claude-tag/overview) | [Slack via ChatGPT](https://learn.chatgpt.com/docs/third-party/slack) | [Slack via cloud agents](https://docs.grok.com/build/agents-window/integrations/slack) | [Discord, Slack, iMessage via BlueBubbles](https://hermesagent.com/docs/user-guide/messaging/) |

\* Leaftext uses [Wisp](01-features/05-settings.md#your-wisp) for chat. iMessage requires a Mac. Hermes connects to iMessage through BlueBubbles.

[Pi Intercom](https://pi.dev/packages/pi-intercom) connects Pi sessions on one computer. [Agent Intercom](https://pi.dev/packages/%40ctliz/agent-intercom-pi) can also connect Pi to Claude Code, Codex and Grok Build when each agent has its adapter installed.

## Working as a team

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| Run agents in parallel | [Separate consoles](01-features/10-agents.md#run-the-agent-in-a-console) | [Pi Subagents plugin](https://pi.dev/packages/pi-subagents) | [Parallel sessions](https://code.claude.com/docs/en/how-claude-code-works) | [Parallel subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) | [Parallel subagents](https://docs.grok.com/build/agents-window/subagents) | [Parallel batch](https://hermesagent.com/docs/user-guide/features/delegation) |
| Start helper agents | [Start another agent](01-features/10-agents.md#an-agent-starts-another-and-waits-on-it) | [Pi Subagents plugin](https://pi.dev/packages/pi-subagents) | [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) | [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) | [Subagents](https://docs.grok.com/build/agents-window/subagents) | [Delegate a task](https://hermesagent.com/docs/user-guide/features/delegation) |

## Voice and chat

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| Talk to an agent by voice | [Desktop Control](01-features/10-agents.md#desktop-control) | [Dictation plugin](https://pi.dev/packages/%40tychenjiajun/pi-voice) | [Voice call](https://code.claude.com/docs/en/desktop) | [ChatGPT Voice](https://learn.chatgpt.com/docs/features/voice) | [Voice chat](https://docs.grok.com/build/agents-window/agent/voice-chat) | [Voice mode](https://hermesagent.com/docs/user-guide/features/voice-mode) |

## Schedules and checks

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| Keep working with the laptop closed | [Keep computer awake](01-features/10-agents.md#closing-the-last-window) | [Keep Pi host awake](https://pi.dev/) | [Cloud session](https://code.claude.com/docs/en/desktop) | [Codex Cloud](https://learn.chatgpt.com/docs/cloud) | [Cloud agent](https://docs.grok.com/build/agents-window/cloud-agent) | [Always-on host](https://hermesagent.com/docs/user-guide/features/cron) |
| Schedule a task | [Scheduled tasks](01-features/10-agents.md#scheduled) | [Pi Schedule plugin](https://pi.dev/packages/pi-schedule) | [Scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks) | [ChatGPT tasks](https://learn.chatgpt.com/docs/automations) | [Cloud automation](https://docs.grok.com/build/agents-window/cloud-agent/automations) | [Cron jobs](https://hermesagent.com/docs/user-guide/features/cron) |
| Run checks before an agent stops | [Stop checks](01-features/10-agents.md#hold-an-agent-to-your-checks) | [Feedback after a turn](https://pi.dev/packages/%40vanillagreen/pi-hooks) | [Stop hook](https://code.claude.com/docs/en/hooks) | [Stop hook](https://learn.chatgpt.com/docs/hooks) | [Stop hook](https://docs.grok.com/build/agents-window/hooks) | [Code verification hook](https://hermesagent.com/docs/user-guide/features/hooks) |

## Models, tools and history

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| Choose from multiple model providers | [Agent accounts and local models](01-features/10-agents.md#run-the-agent-in-a-console) | [Provider picker](https://pi.dev/) | [Claude models](https://code.claude.com/docs/en/desktop) | [Custom provider in Codex CLI](https://learn.chatgpt.com/docs/config-file/config-advanced) | [Grok, Claude and Gemini by plan](https://docs.grok.com/build/agents-window/help/models-and-usage/available-models) | [Provider per job](https://hermesagent.com/docs/user-guide/features/cron) |
| Add skills or tools | [Leaftext plugin](01-features/10-agents.md#install-the-plugin) | [Extensions and skills](https://pi.dev/) | [Claude Code tools](https://code.claude.com/docs/en/overview) | [Skills and plugins](https://learn.chatgpt.com/docs/skills-and-plugins) | [Skills](https://docs.grok.com/build/agents-window/skills) | [Skills](https://hermesagent.com/docs/user-guide/features/skills) |
| Branch a conversation | [Fork and compare](01-features/10-agents.md#fork-and-compare) | [Session tree](https://pi.dev/) | [Branch in Claude Code](https://code.claude.com/docs/en/how-claude-code-works) | [Fork a chat](https://learn.chatgpt.com/docs/developer-commands) | [Fork a session](https://docs.grok.com/build/features/sessions) | [Branch a session](https://hermesagent.com/docs/reference/slash-commands) |

## How to read the differences

**Leaftext.** Closing the window leaves your agents running. Putting that computer to sleep pauses their work.

**Pi.** Desktop control, chat bridges and scheduling use separate extensions. Pi Hooks can pass feedback to the agent at the end of a turn.

**Claude Desktop.** Cowork asks for access to each app. Claude Code sessions can exchange messages. Claude Tag connects Slack workspaces on eligible plans. [Claude Code channels](https://code.claude.com/docs/en/channels) also offer Discord and iMessage plugins. A cloud session can continue while your laptop sleeps.

**Codex / ChatGPT.** Codex can assign work to its own subagents. The Codex command line also supports local models through Ollama and LM Studio. ChatGPT in Slack can send repository tasks to Codex Cloud. Codex cloud tasks can continue while the laptop sleeps.

**Cursor / Grok Build.** Grok Build agents can message each other within one session. Desktop control includes driving a self-hosted worker. The worker needs to stay awake.

**Hermes.** Hermes agents can share a group chat or message one another directly. To keep work running with your laptop closed, host Hermes on a separate, always-on computer.

For file formats and editing tools, [compare readers and editors](05-compare.md#the-chart).
