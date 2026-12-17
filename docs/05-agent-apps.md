# Compare agent apps

> What agents can do together, how you can reach them and where the work runs

Each mark links to a product guide. A check means the product offers the feature, including through a built-in cloud or team mode. A cross means the standard product lacks it. Plans and supported operating systems vary. Third-party extensions are separate.

## At a glance

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| **Agents can message each other** | [✅](01-features/10-agents.md#agents-in-different-consoles-talk-to-each-other) | [❌](https://pi.dev/) | [✅](https://code.claude.com/docs/en/cross-session-messaging) | [❌](https://learn.chatgpt.com/docs/agent-configuration/subagents) | [✅](https://docs.grok.com/build/features/agent-messaging) | [✅](https://hermesagent.com/docs/user-guide/bot-mode) |
| **Control desktop apps** | [✅](01-features/10-agents.md#desktop-control) | [❌](https://pi.dev/) | [✅](https://code.claude.com/docs/en/desktop) | [✅](https://learn.chatgpt.com/docs/computer-use) | [✅](https://docs.grok.com/build/agents-window/cloud-agent/self-hosted/computer-use) | [✅](https://hermesagent.com/docs/user-guide/features/computer-use) |
| **Discord, Slack or iMessage** | [✅](01-features/05-settings.md#your-wisp) | [❌](https://pi.dev/) | [✅](https://claude.com/docs/claude-tag/overview) | [✅](https://learn.chatgpt.com/docs/third-party/slack) | [✅](https://docs.grok.com/build/agents-window/integrations/slack) | [✅](https://hermesagent.com/docs/user-guide/messaging/slack) |

A check in the messaging row means at least one service. [Wisp](01-features/05-settings.md#your-wisp) supports Discord and Slack, plus iMessage on Mac.

## Working as a team

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| Run agents in parallel | [✅](01-features/10-agents.md#run-the-agent-in-a-console) | [❌](https://pi.dev/) | [✅](https://code.claude.com/docs/en/desktop) | [✅](https://learn.chatgpt.com/docs/agent-configuration/subagents) | [✅](https://docs.grok.com/build/agents-window) | [✅](https://hermesagent.com/docs/user-guide/features/delegation) |
| Start helper agents | [✅](01-features/10-agents.md#an-agent-starts-another-and-waits-on-it) | [❌](https://pi.dev/) | [✅](https://code.claude.com/docs/en/sub-agents) | [✅](https://learn.chatgpt.com/docs/agent-configuration/subagents) | [✅](https://docs.grok.com/build/agents-window/subagents) | [✅](https://hermesagent.com/docs/user-guide/features/delegation) |

## Voice and chat

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| Talk to an agent by voice | [✅](01-features/10-agents.md#desktop-control) | [❌](https://pi.dev/) | [✅](https://code.claude.com/docs/en/desktop) | [✅](https://learn.chatgpt.com/docs/computer-use) | [✅](https://docs.grok.com/build/agents-window/agent/voice-chat) | [✅](https://hermesagent.com/docs/user-guide/features/voice-mode) |

## Schedules and checks

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| Keep working with the laptop closed | [❌](01-features/10-agents.md#closing-the-last-window) | [❌](https://pi.dev/) | [✅](https://code.claude.com/docs/en/desktop) | [✅](https://learn.chatgpt.com/docs/cloud) | [✅](https://docs.grok.com/build/agents-window/cloud-agent) | [✅](https://hermesagent.com/docs/user-guide/features/cron) |
| Schedule a task | [✅](01-features/10-agents.md#scheduled) | [❌](https://pi.dev/) | [✅](https://code.claude.com/docs/en/desktop-scheduled-tasks) | [✅](https://learn.chatgpt.com/docs/automations) | [✅](https://docs.grok.com/build/agents-window/cloud-agent/automations) | [✅](https://hermesagent.com/docs/user-guide/features/cron) |
| Run checks before an agent stops | [✅](01-features/10-agents.md#hold-an-agent-to-your-checks) | [❌](https://pi.dev/) | [✅](https://code.claude.com/docs/en/hooks) | [✅](https://learn.chatgpt.com/docs/hooks) | [✅](https://docs.grok.com/build/agents-window/hooks) | [✅](https://hermesagent.com/docs/user-guide/features/hooks) |

## Models, tools and history

| Feature | Leaftext | Pi | Claude Desktop | Codex / ChatGPT | Cursor / Grok Build | Hermes |
| --- | --- | --- | --- | --- | --- | --- |
| Choose from multiple model providers | [✅](01-features/10-agents.md#run-the-agent-in-a-console) | [✅](https://pi.dev/) | [❌](https://code.claude.com/docs/en/desktop) | [❌](https://learn.chatgpt.com/docs/agent-configuration/subagents) | [✅](https://docs.grok.com/build/agents-window/help/models-and-usage/available-models) | [✅](https://hermesagent.com/docs/user-guide/features/computer-use) |
| Add skills or tools | [✅](01-features/10-agents.md#install-the-plugin) | [✅](https://pi.dev/) | [✅](https://code.claude.com/docs/en/overview) | [✅](https://learn.chatgpt.com/docs/skills-and-plugins) | [✅](https://docs.grok.com/build/agents-window/skills) | [✅](https://hermesagent.com/docs/user-guide/features/skills) |
| Branch a conversation | [✅](01-features/10-agents.md#fork-and-compare) | [✅](https://pi.dev/) | [✅](https://code.claude.com/docs/en/sub-agents) | [✅](https://learn.chatgpt.com/docs/hooks) | [✅](https://docs.grok.com/build/features/sessions) | [✅](https://hermesagent.com/docs/user-guide/bot-mode) |

## How to read the differences

**Leaftext.** An agent in one console can ask an agent in another console to edit a file. Claude Code can talk directly to Codex or Antigravity. The agent that asked can run the checks when the reply arrives. The computer hosting those consoles needs to stay awake.

**Pi.** The base terminal agent can branch conversations and switch providers. [Agent Intercom](https://pi.dev/packages/%40ctliz/agent-intercom-pi) adds messages between sessions.

**Claude Desktop.** The messaging mark covers Claude Code sessions talking to each other. For work that needs to continue through sleep, start a cloud session.

**Codex / ChatGPT.** Returning a result to a parent agent counts as delegation. “Agents can message each other” asks whether independent agents can contact each other. Codex cloud tasks can continue while the laptop sleeps.

**Cursor / Grok Build.** Agents in one session can message each other. Desktop control includes driving a self-hosted worker. The worker needs to stay awake.

**Hermes.** Named agents can share a group chat. To keep work running with your laptop closed, host Hermes on a separate, always-on computer.

For file formats and editing tools, [compare readers and editors](05-compare.md#the-chart).
