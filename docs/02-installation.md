# Installation

> Install Leaftext on Windows or Mac

Jump to [Windows](#windows), [Mac](#macos) or [updates](#updates).

## Platforms

- [Download for Windows](https://github.com/ryanallen/leaftext/releases/latest/download/leaftext-windows-x86_64.exe) for 64-bit Windows 10 or later.
- [Download for macOS](https://github.com/ryanallen/leaftext/releases/latest/download/leaftext-macos-universal.dmg) for Apple silicon or Intel.

For previous versions, see [all releases](https://github.com/ryanallen/leaftext/releases).

## Install

### macOS

1. Download [the disk image](https://github.com/ryanallen/leaftext/releases/latest/download/leaftext-macos-universal.dmg) and open it.
2. Drag Leaftext into **Applications**.
3. Eject the disk image from the Finder sidebar.
4. Open Leaftext from Applications. If macOS blocks the app, [check the warning](#mac-blocks-the-first-launch).

### Windows

1. Download [the installer](https://github.com/ryanallen/leaftext/releases/latest/download/leaftext-windows-x86_64.exe) and run it.
2. If **Windows protected your PC** appears, [review the warning](#windows-warns-before-it-runs).
3. Confirm the destination folder and click **Install**. Leaftext opens when the installer finishes.

After that, open it from the Start Menu.

## The first-launch warnings

Check that you downloaded Leaftext from the release links above. Stop if the warning reports malware or you cannot verify the source.

### Mac blocks the first launch

![The macOS System Settings Privacy & Security pane scrolled to the Security section, where a line names Leaftext as blocked with an Open Anyway button beside it](../imgs/install-mac-open-anyway.png)

If macOS cannot verify the developer, review [Apple’s guidance](https://support.apple.com/en-us/102445) before opening the app.

1. Open Leaftext, and click **Done** when macOS refuses.
2. Open **System Settings → Privacy & Security**.
3. Scroll to Security and click **Open Anyway** beside Leaftext.
4. Click **Open Anyway** again in the box that asks.
5. Enter your password or use Touch ID.

![The macOS confirmation box titled Open “Leaftext”?, saying Apple is not able to verify it is free from malware, with a blue Open Anyway button above a Done button](../imgs/install-mac-open-confirm-v2.png)

On macOS 12 or earlier, right-click the app in Applications and choose **Open** instead.

If the option is missing on a managed Mac, ask your administrator.

### Windows warns before it runs

![The Windows protected your PC dialog with More info already expanded: leaftext beside App, Unknown publisher beside Publisher, and Run anyway next to Don’t run at the foot](../imgs/install-windows-v2.png)

Select **More info** to inspect the program. Continue only if you trust the download and your organization allows it.

## Where it goes

Windows installs Leaftext in your user folder. On Mac, Applications may require an administrator password.

| Platform | The app | Its data |
| --- | --- | --- |
| macOS | `/Applications/leaftext.app` | `~/Library/Application Support/com.ryanallen.leaftext` |
| Windows | `%LOCALAPPDATA%\Programs\leaftext\bin\leaftext.exe` | `%APPDATA%\ryanallen\leaftext\config` and `%LOCALAPPDATA%\ryanallen\leaftext\data` |

Reinstalling or moving the app keeps your settings and recent files. [Settings → Paths](01-features/05-settings.md#paths) lists every file.

> [!IMPORTANT]
> Upgrading from v0.1.364 or earlier on Windows? Uninstall that copy from **Settings → Apps** first, or you will have two.

## File associations

![A file in Explorer showing the green leaf icon, with the Open with menu expanded and Leaftext listed in it](../imgs/file-associations.png)

Leaftext appears in **Open with** for supported files. To make it the default for a file type, choose it once in your system settings.

- On Windows, right-click a file and choose **Open with → Choose another app → Leaftext**. Select Always.
- On Mac, select a file and choose **Get Info → Open with → Leaftext**. Select Change All.

A file opened while Leaftext is running joins it as a new tab.

## Launch

Press `Ctrl+O` on Windows or `Cmd+O` on macOS to open your first file. The [Quickstart](03-quickstart.md) takes it from there.

## Updates

![A bell in the app bar with a green dot on it, and the panel under it holding a single green Restart to update button](../imgs/update.png)

Leaftext checks for a new version when it starts. When one is ready, a bell appears in the app bar. The update installs the next time you open the app, or straight away if you press **Restart to update**.

## Uninstall

- macOS: drag `leaftext.app` from Applications to the Trash.
- Windows: **Settings → Apps → Leaftext → Uninstall**.

Uninstalling leaves your documents and [profile](#where-it-goes) in place.

## FAQ

### Is the warning a virus alert

Check the exact wording. An unknown publisher warning concerns identity. If your system reports a threat, stop.

### Why do I have two Leaftext entries

An older Windows installer can leave a second entry in **Installed apps**. Compare the version numbers with the version on the Leaftext home screen to identify the older entry.

### Does it need administrator rights

Windows installs in your profile. Your Mac or workplace may require approval.

### Does it need an internet connection

You can read, edit and search local files offline. Updates, [font downloads](01-features/06-themes.md#fonts) and cloud agents use the internet. [GitHub sync](01-features/03-library.md#github-sync) and [ElevenLabs read aloud](01-features/05-settings.md#read-aloud) go online when you use them.

### Where are my settings stored

See [Settings → Paths](01-features/05-settings.md#paths).

### Can I install it on Linux

No. Leaftext is for macOS and Windows.

## Next

- [Quickstart](03-quickstart.md)
- [Settings](01-features/05-settings.md)
