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
4. Open Leaftext from Applications, and click **Open** when macOS asks about an app downloaded from the internet.

### Windows

1. Download [the installer](https://github.com/ryanallen/leaftext/releases/latest/download/leaftext-windows-x86_64.exe) and run it.
2. When Windows asks whether to run it, check that it names Ryan Allen as the publisher, then click **Run**.
3. Confirm the destination folder and click **Install**. Leaftext opens when the installer finishes.

After that, open it from the Start Menu.

## The first-launch warnings

Check that you downloaded Leaftext from the release links above. Stop if the warning reports malware or you cannot verify the source.

### Mac blocks the first launch

Leaftext is signed with its developer's Apple Developer ID and notarized by Apple, so macOS only asks once whether to open an app downloaded from the internet. If macOS says it cannot verify the developer, the disk image predates signing: download it again from the link above. If it still refuses, stop and read [Apple’s guidance](https://support.apple.com/en-us/102445).

If the app is blocked on a managed Mac, ask your administrator.

### Windows warns before it runs

![Windows' Open File security warning for the downloaded installer, naming Ryan Allen as the publisher, with Run and Cancel buttons](../imgs/install-windows-signed.png)

The installer and the app are signed, so Windows names Ryan Allen as the publisher when it asks whether to run a file from the internet. Click **Run** if that is the name it shows. Windows can still show a box like this for each new release. If it names another publisher, or no publisher, stop: the file is not the one released here.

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

![A bell in the app bar with a green dot on it, and the panel under it holding a single Restart to update button](../imgs/update-v3.png)

Leaftext checks for a new version when it starts. When one is ready, a bell appears in the app bar. The update installs the next time you open the app, or straight away if you press **Restart to update**.

On a Mac, the first signed version may ask again for a folder you had already allowed.

## Uninstall

- macOS: drag `leaftext.app` from Applications to the Trash.
- Windows: **Settings → Apps → Leaftext → Uninstall**.

Uninstalling leaves your documents and [profile](#where-it-goes) in place.

## FAQ

### Is the warning a virus alert

No. The box asking whether to run a file from the internet appears for every downloaded program, and it names Ryan Allen as Leaftext's publisher. If your system reports a threat, stop.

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
