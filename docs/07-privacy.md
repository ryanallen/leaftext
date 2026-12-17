# Privacy

> What Leaftext reads, where it keeps it, and who it talks to

Opening a document, sending a message to an agent and syncing a folder involve different services. Here’s what each one uses.

## What stays on your computer

Leaftext stores settings, recent files, reading progress and the list of vaults in your user profile. The documents stay in the folders you chose.

## Who the app talks to

- **Agents.** [Each agent](01-features/10-agents.md) uses its own account and model provider. Messages and file contents you share with an agent can reach that provider.
- **GitHub.** Leaftext checks for updates at launch. If you enable [GitHub sync](01-features/03-library.md#github-sync), it also pushes changes to the repository you chose.
- **Desktop Control.** When you share a window, the agent can see its contents. [Jev](09-details/agents.md#jev-and-permissions) is optional and uses your Vercel AI Gateway key.
- **Fonts.** A theme can download fonts from Google Fonts.
- **A web page you open.** A web page tab loads that page the way a browser does.
- **A voice you choose.** [Read aloud](01-features/05-settings.md#read-aloud) uses the system voice you pick. An ElevenLabs voice sends the passage you chose, and only after you press Continue.
- **Messages.** Connect [your wisp](01-features/05-settings.md#your-wisp) to Slack or Discord to exchange messages there. On Mac you can also connect iMessage.

## Google Drive

Leaftext never signs in to Google. If the Google Drive app is installed, your My Drive folder appears as an ordinary folder, and the Drive app does its own syncing.

A Google Docs, Sheets or Slides shortcut opens its document in your browser. The document is opened by Google, not fetched into Leaftext.

## Questions

Ask on the [Get help](04-help.md) page, or write to leaftextmail@gmail.com.
