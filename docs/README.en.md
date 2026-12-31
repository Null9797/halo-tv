<div align="center">
  <img src="../website/images/brand/halotv.png" width="112" height="112" alt="HaloTV logo">
  <h1>HaloTV</h1>
  <p><strong>Your TV, Reimagined.</strong></p>
  <p>Free for personal use · Launcher for Android TV · 6.0 stable release</p>
  <p><a href="https://halo-tv.pages.dev/en/">Official website</a> · <a href="#quark-drive-downloads">Quark Drive</a> · <a href="#download-and-install">Download and install</a> · <a href="https://github.com/Null9797/halo-tv/releases/download/v6.0-halo/HaloTV-6.0-source.zip">Full source ZIP</a> · <a href="README.md">Documentation (Chinese)</a> · <a href="https://github.com/Null9797/halo-tv/issues">Issues</a> · <a href="README.zh-CN.md">简体中文</a></p>
</div>

[![HaloTV 6.0 with the Block Drift wallpaper on a TV](../website/images/6.0/home.webp)](../website/images/6.0/home.webp)

HaloTV is based on [Aerial](https://github.com/pengchujin/aerial-tv) and published by Null_. Thanks to the original author and everyone who has contributed. HaloTV retains the original copyright and [MIT license](../LICENSE-MIT.txt).

## Download and install

### Quark Drive downloads

[Open the Quark Drive share](https://pan.quark.cn/s/96c264d59e08) · [Copy the share text from the official website](https://halo-tv.pages.dev/#quark-download)

```text
我用夸克网盘给你分享了「HaloTV 电视桌面软件」，点击链接或复制整段内容，打开「夸克APP」即可获取。
/~6e093cYlwa~:/
链接：https://pan.quark.cn/s/96c264d59e08
```

1. Copy the full share text above and open the Quark app, or open the share page directly.
2. Sign in, choose Standard, Guard, or Lite, and save it to your drive.
3. Download the APK and follow the [installation guide](../INSTALL.md) to install it on your TV.

Keep the share link to check for newer uploads. Check the APK version before saving it. If the file you need is missing, use the GitHub link for your edition.

### Cloud storage and GitHub downloads

If this is your first installation, choose the edition that fits your TV. If you already use independent HaloTV, install the same edition over it to keep your settings.

| Edition | Use case | Cloud storage | GitHub |
| --- | --- | --- | --- |
| **Standard** | Android 5.0+; try this first | [Choose a drive](https://halo-tv.pages.dev/#tv-standard) | [APK](https://github.com/Null9797/halo-tv/releases/download/v6.0-halo/HaloTV-6.0-standard.apk) |
| **Guard** | Android 5.0+; try it on firmware that restricts third-party launchers | [Choose a drive](https://halo-tv.pages.dev/#tv-guard) | [APK](https://github.com/Null9797/halo-tv/releases/download/v6.0-halo/HaloTV-6.0-guard.apk) |
| **Lite** | Android 4.0+; designed for older or lower-powered TVs | [Choose a drive](https://halo-tv.pages.dev/#tv-lite) | [APK](https://github.com/Null9797/halo-tv/releases/download/v6.0-halo/HaloTV-6.0-lite.apk) |

[Installation guide (Chinese)](../INSTALL.md) · [6.0 release](https://github.com/Null9797/halo-tv/releases/tag/v6.0-halo) · [SHA-256 checksums](releases/SHA256SUMS-6.0.txt)

Download the APK for your edition and follow the TV's installation prompts. The installation guide covers transferring the APK and installing it with ADB. Existing independent installations can check for an update under **Control Center → Software Update**. HaloTV tries the official website first and uses GitHub as a fallback.

Standard and Guard share the same Android package ID, so choose one. Lite uses a separate package ID and supports its lightweight launcher guard on Android 5.0 or later.

### HaloTV Mobile Assistant

Connect your phone and TV to the same home network to install an official HaloTV edition or manage your TV. The TV must support network debugging for installation through the assistant.

| Platform | Requirements | Download | GitHub |
| --- | --- | --- | --- |
| **Android 4.0** | Android 8.0 or later | [Choose a drive](https://halo-tv.pages.dev/#assistant-android) · [Source ZIP](https://halo-tv.pages.dev/assistant/HaloTV-Mobile-Assistant-4.0-source.zip) | [Release](https://github.com/Null9797/halo-tv/releases/tag/assistant-v4.0) |
| **iOS 3.0** | iOS 16.0 or later. Self-sign the IPA before sideloading. | [Choose a drive](https://halo-tv.pages.dev/#assistant-ios) · [Source ZIP](https://halo-tv.pages.dev/assistant/HaloTV-Mobile-Assistant-iOS-3.0-source.zip) | [Release](https://github.com/Null9797/halo-tv/releases/tag/assistant-ios-v3.0) |

[Setup guide (Chinese)](https://halo-tv.pages.dev/assistant/) · [SHA-256 checksums](https://halo-tv.pages.dev/assistant/SHA256SUMS.txt)

## Everyday features

- **Dynamic Island** in Standard and Guard shows background music and progress for phone uploads and app updates. Place it at the lower left, top center, or upper right.
- **Home screen customization** includes a glass Dock, three app icon shapes, focus effects, clock and weather, wallpapers, and screensavers.
- **Remote and family controls** include a quick-access Control Center, app choices and quizzes in Kids mode, and larger icons and break reminders in Elders mode.
- **Phone management** lets you scan a QR code on the same network to adjust settings, upload media, or send an update APK for the TV to verify.

## Screenshots from a TV

| Control Center | HaloTV Settings | Kids and elders settings |
| :---: | :---: | :---: |
| [![Control Center](../website/images/6.0/control.webp)](../website/images/6.0/control.webp) | [![HaloTV Settings](../website/images/6.0/settings.webp)](../website/images/6.0/settings.webp) | [![Kids and elders settings](../website/images/6.0/family.webp)](../website/images/6.0/family.webp) |

[Full TV screenshot gallery](GALLERY.md) · [Wallpaper and screensaver settings](../website/images/6.0/wallpaper.webp) · [Flip clock](../website/images/6.0/clock.webp) · [A Day by the Sea](../website/images/6.0/sun.webp)

These screenshots and the [video tour](https://halo-tv.pages.dev/images/6.0/tour.mp4) show HaloTV 6.0 (Guard build 497) on a TCL TV with the interface set to Chinese. The layout depends on your edition and settings.

## What’s new in 6.0

**Standard and Guard 498 · Lite 329**

The new Dock wraps around within the same row. Magic glow picks up the colour of the selected app, even with a custom icon.

Discover five new wallpapers, including an album of 3–10 family photos. The flip clock can show the current song. Kids mode adds full-screen quizzes and break reminders.

Install the same edition over your current one to keep your settings. The first upgrade to 6.0 enables Magic glow. Some features depend on your TV and edition. Updates keep your app order, custom icons and family settings.

[Read the full release notes on the website (Chinese)](https://halo-tv.pages.dev/help/release-6.0.html)

[6.0 release notes (Chinese)](releases/RELEASE-6.0.md) · [4.3 release notes (Chinese)](releases/RELEASE-4.3.md) · [Release history](../RELEASE_NOTES.md)

## Installation help and feedback

[Full FAQ (Chinese)](../FAQ.md) · [Launcher guard diagnostics](HALO_GUARD_TOOL.md) · [Documentation index](README.md) · [Update and launcher guard guide](https://halo-tv.pages.dev/help/update-and-setup.html)

### Frequently asked questions

**Can I keep Aerial installed?** Yes. The independent edition of HaloTV can run alongside Aerial with separate permissions and app data. Enable only one launcher guard at a time.

**Can I update my existing installation to 6.0?** You can update an independent installation by installing the same edition over it. The independent APK cannot replace a legacy installation with a different package ID. Version 3.2.4 removed settings import across package IDs.

**Will the default launcher, start at boot, and launcher guard work on my TV?** Availability depends on your TV firmware and the permissions granted by the system. Use the diagnostic guide to check whether the guard is actually active.

**What if the online update fails?** Manually download the matching 6.0 APK from the table and use an installation method your TV supports. The full FAQ covers download failures and system installation restrictions.

### Report a problem or suggest a feature

Search [existing GitHub Issues](https://github.com/Null9797/halo-tv/issues) first. Then use the [bug report](https://github.com/Null9797/halo-tv/issues/new?template=bug_report.yml) or [feature request](https://github.com/Null9797/halo-tv/issues/new?template=feature_request.yml) form. For a bug, include your TV model, Android version, HaloTV version, edition (Standard, Guard, or Lite), and the steps to reproduce it. Issues are public, so redact QR codes, IP addresses, account details, and personal information from screenshots and logs.

## Licensing and credits

- HaloTV is based on [pengchujin/aerial-tv](https://github.com/pengchujin/aerial-tv). See [LICENSE](../LICENSE) and [NOTICE](NOTICE.md).
- The Bing wallpaper archive is provided by [YanGN](https://github.com/ygnstudio/bing_wallpaper_archive). The online video catalogue references [Aerial Views](https://github.com/theothernt/AerialViews), and the videos are from Apple. Media rights belong to their respective owners.
- HaloTV is neither affiliated with nor endorsed by the original Aerial author, Apple, or TV manufacturers.

[Full app source ZIP](https://github.com/Null9797/halo-tv/releases/download/v6.0-halo/HaloTV-6.0-source.zip) · [Contributing](../.github/CONTRIBUTING.md) · [Past releases](https://github.com/Null9797/halo-tv/releases)

Existing MIT rights and third-party terms are preserved. The [HaloTV terms](../LICENSE-HaloTV.md) cover only the [listed new material](../LICENSE-SCOPE.md). Official TV packages may be shared unchanged for free.
