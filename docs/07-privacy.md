# Privacy

> Where your files, messages and settings go

You can read and edit local documents offline. When you ask an agent for help, the text and files it uses may reach its provider.

## What stays on your computer

Your documents stay in their original folders. Leaftext saves settings, recent files, reading progress and the list of folders you added in [your profile](01-features/05-settings.md#paths).

## Who the app talks to

- **Agents.** [Each agent](01-features/10-agents.md) uses its own account and model provider. Messages and file contents you share with an agent can reach that provider.
- **GitHub.** Leaftext checks for updates at launch. If you enable [GitHub sync](01-features/03-library.md#github-sync), it also pushes changes to the repository you chose.
- **Desktop Control.** When you share a window, the agent can see its contents. [Jev](09-details/agents.md#jev-and-permissions) is optional and uses your Vercel AI Gateway key.
- **Fonts.** A theme can download fonts from Google Fonts.
- **Websites.** Opening a web tab contacts that site and the services it uses.
- **Speech.** [Read aloud](01-features/05-settings.md#read-aloud) uses the system voice you pick. An ElevenLabs voice sends the passage you chose, and only after you press Continue. [AI notes](01-features/10-agents.md#ai-notes-transcription) and voice messages to your wisp send their recording to ElevenLabs.
- **Messages.** Connect [your wisp](01-features/05-settings.md#your-wisp) to Slack or Discord to exchange messages there. On Mac you can also connect iMessage. A paired Apple Watch reaches your computer through a relay we run on Cloudflare. What you say is locked on the watch and unlocked only on your computer, so we cannot read it, and the relay keeps none of it. Pairing tells the relay only the first half of the number you type.

## Google Drive

Leaftext never signs in to Google. If the Google Drive app is installed, your My Drive folder appears as an ordinary folder, and the Drive app does its own syncing.

A Google Docs, Sheets or Slides shortcut opens its document in your browser. Google handles access to that document.

## Questions

Ask on the [Get help](04-help.md) page, or write to leaftextmail@gmail.com.
