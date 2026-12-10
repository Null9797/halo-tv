<div align="center">
  <img src="../website/images/brand/halotv.png" width="112" height="112" alt="HaloTV logo">
  <h1>HaloTV</h1>
  <p><strong>Your TV, your home screen.</strong></p>
  <p>Free, open-source launcher for Android TV · Release 4.3</p>
  <p><a href="https://halo-tv.pages.dev/">Official website</a> · <a href="#quark-drive-downloads">Quark Drive</a> · <a href="#download-and-install">Download and install</a> · <a href="https://github.com/Null9797/halo-tv/releases/download/v4.3-halo/HaloTV-4.3-source.zip">Full source ZIP</a> · <a href="README.md">Documentation (Chinese)</a> · <a href="https://github.com/Null9797/halo-tv/issues">Issues</a> · <a href="../README.md">简体中文</a></p>
</div>

[![HaloTV 4.2 on a TV showing a static wallpaper, clock, compact weather and app row](../website/images/showcase/main-4.2.jpg)](../website/images/showcase/main-4.2.jpg)

HaloTV is based on [Aerial](https://github.com/pengchujin/aerial-tv) and published by Null_. Thanks to the original author and everyone who has contributed. HaloTV retains the original copyright and [MIT license](../LICENSE).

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

Keep the share link to check for newer uploads. Check the APK version before saving it. The direct links below provide 4.3 even if the share has yet to be updated.

### Direct downloads from the website and GitHub

If this is your first installation, choose the edition that fits your TV. If you already use independent HaloTV, install the same edition over it to keep your settings.

| Edition | Use case | Website | GitHub |
| --- | --- | --- | --- |
| **Standard** | Android 5.0+; try this first | [APK](https://halo-tv.pages.dev/updates/HaloTV%E7%94%B5%E8%A7%86%E6%A1%8C%E9%9D%A2-4.3-%E6%A0%87%E5%87%86%E7%89%88.apk) | [APK](https://github.com/Null9797/halo-tv/releases/download/v4.3-halo/HaloTV-4.3-standard.apk) |
| **Guard** | Android 5.0+; try it on firmware that restricts third-party launchers | [APK](https://halo-tv.pages.dev/updates/HaloTV%E7%94%B5%E8%A7%86%E6%A1%8C%E9%9D%A2-4.3-%E5%AE%88%E6%8A%A4%E7%89%88.apk) | [APK](https://github.com/Null9797/halo-tv/releases/download/v4.3-halo/HaloTV-4.3-guard.apk) |
| **Lite** | Android 4.0+; designed for older or lower-powered TVs | [APK](https://halo-tv.pages.dev/updates/HaloTV%E7%94%B5%E8%A7%86%E6%A1%8C%E9%9D%A2-4.3-%E8%BD%BB%E9%87%8F%E7%89%88.apk) | [APK](https://github.com/Null9797/halo-tv/releases/download/v4.3-halo/HaloTV-4.3-lite.apk) |

[Installation guide (Chinese)](../INSTALL.md) · [4.3 release](https://github.com/Null9797/halo-tv/releases/tag/v4.3-halo) · [SHA-256 checksums](releases/SHA256SUMS-4.3.txt)

Download the APK for your edition and follow the TV's installation prompts. The installation guide covers transferring the APK and installing it with ADB. Existing independent installations can check for an update under **Control Center → Software Update**. HaloTV tries the official website first and uses GitHub as a fallback.

Standard and Guard share the same Android package ID, so choose one. Lite uses a separate package ID and supports its lightweight launcher guard on Android 5.0 or later.

### HaloTV Mobile Assistant

Connect your phone and TV to the same home network to install an official HaloTV edition or manage your TV. The TV must support network debugging for installation through the assistant.

| Platform | Requirements | Download | GitHub |
| --- | --- | --- | --- |
| **Android 2.1** | Android 8.0 or later | [APK](https://halo-tv.pages.dev/assistant/HaloTV%E6%89%8B%E6%9C%BA%E5%8A%A9%E6%89%8B%E5%AE%89%E5%8D%93%E7%89%88-2.1.apk) · [Source ZIP](https://halo-tv.pages.dev/assistant/HaloTV-Mobile-Assistant-2.1-source.zip) | [Release](https://github.com/Null9797/halo-tv/releases/tag/assistant-v2.1) |
| **iOS 1.0** | iOS 16.0 or later. Self-sign the IPA before sideloading. | [IPA](https://halo-tv.pages.dev/assistant/HaloTV%E6%89%8B%E6%9C%BA%E5%8A%A9%E6%89%8BiOS%E7%89%88-1.0%EF%BC%88%E9%9C%80%E8%87%AA%E7%AD%BE%E5%AE%89%E8%A3%85%EF%BC%89.ipa) · [Source ZIP](https://halo-tv.pages.dev/assistant/HaloTV-Mobile-Assistant-iOS-1.0-source.zip) | [Release](https://github.com/Null9797/halo-tv/releases/tag/assistant-ios-v1.0) |

[Setup guide (Chinese)](https://halo-tv.pages.dev/assistant/) · [SHA-256 checksums](https://halo-tv.pages.dev/assistant/SHA256SUMS.txt)

## Everyday features

- **Dynamic Island** in Standard and Guard shows background music and progress for phone uploads and app updates. Place it at the lower left, top center, or upper right.
- **Home screen customization** includes a glass Dock, two corner styles for icons and the Dock, remote-focus styles, clock and weather, wallpapers, and screensavers.
- **Remote and family controls** include a quick-access Control Center, app choices and quizzes in Kids mode, and larger icons and break reminders in Elders mode.
- **Phone management** lets you scan a QR code on the same network to adjust settings, upload media, or send an update APK for the TV to verify.

## Screenshots from a TV

| Control Center | HaloTV Settings | Kids mode settings |
| :---: | :---: | :---: |
| [![Control Center](../website/images/showcase/control-4.2.jpg)](../website/images/showcase/control-4.2.jpg) | [![HaloTV Settings](../website/images/showcase/settings-4.2.jpg)](../website/images/showcase/settings-4.2.jpg) | [![Kids mode settings](../website/images/showcase/kids-4.2.jpg)](../website/images/showcase/kids-4.2.jpg) |

[Full TV screenshot gallery](GALLERY.md) · [Wallpaper and screensaver settings](../website/images/showcase/wallpaper-menu-4.2.jpg) · [Flip clock](../website/images/showcase/clock-dim-4.2.jpg) · [Static wallpapers](../website/images/showcase/wallpaper-4.2.jpg) · [Clock positions](GALLERY.md#时钟位置)

The full-size screenshots are 1920 × 1080 and show HaloTV 4.2 on a real TV. What you see on your TV may vary with the device and your settings.

## What's new in 4.3

The Dock now rises under the focused app and settles when focus moves away. Inter, heavier Chinese text and a retuned flip clock improve readability. More preinstalled TV apps appear in the launcher, and all editions support custom folder names.

The new screensaver follows the current desktop wallpaper. Standard and Guard can also continue local or online videos. This release improves 4K still-image memory usage, first-frame display, remote focus and sound in settings, and photo and video upload feedback. Parents can set quiz length, passing score and reward time separately. Device-specific guard and standby fixes are detailed in the full release notes.

Standard and Guard use build **360**. Lite uses **202**. All three editions passed same-edition upgrade and launch checks from both 4.2.1 and the latest 4.2.5 test build on an Android TV emulator.

[Full 4.3 release notes (Chinese)](releases/RELEASE-4.3.md) · [Release history](../RELEASE_NOTES.md) · [Build verification](releases/VERIFICATION-4.3.json)

## Installation help and feedback

[Full FAQ (Chinese)](../FAQ.md) · [Launcher guard diagnostics](HALO_GUARD_TOOL.md) · [Documentation index](README.md) · [Update and launcher guard guide](https://halo-tv.pages.dev/help/update-and-setup.html)

### Frequently asked questions

**Can I keep Aerial installed?** Yes. The independent edition of HaloTV can run alongside Aerial with separate permissions and app data. Enable only one launcher guard at a time.

**Can I update my existing installation to 4.3?** You can update an independent installation by installing the same edition over it. The independent APK cannot replace a legacy installation with a different package ID. Version 3.2.4 removed settings import across package IDs.

**Will the default launcher, start at boot, and launcher guard work on my TV?** Availability depends on your TV firmware and the permissions granted by the system. Use the diagnostic guide to check whether the guard is actually active.

**What if the online update fails?** Manually download the matching 4.3 APK from the table and use an installation method your TV supports. The full FAQ covers download failures and system installation restrictions.

### Report a problem or suggest a feature

Search [existing GitHub Issues](https://github.com/Null9797/halo-tv/issues) first. Then use the [bug report](https://github.com/Null9797/halo-tv/issues/new?template=bug_report.yml) or [feature request](https://github.com/Null9797/halo-tv/issues/new?template=feature_request.yml) form. For a bug, include your TV model, Android version, HaloTV version, edition (Standard, Guard, or Lite), and the steps to reproduce it. Issues are public, so redact QR codes, IP addresses, account details, and personal information from screenshots and logs.

## Open source and credits

- HaloTV is based on [pengchujin/aerial-tv](https://github.com/pengchujin/aerial-tv). See [LICENSE](../LICENSE) and [NOTICE](NOTICE.md).
- The Bing wallpaper archive is provided by [YanGN](https://github.com/ygnstudio/bing_wallpaper_archive). The online video catalogue references [Aerial Views](https://github.com/theothernt/AerialViews), and the videos are from Apple. Media rights belong to their respective owners.
- HaloTV is neither affiliated with nor endorsed by the original Aerial author, Apple, or TV manufacturers.

[Full app source ZIP](https://github.com/Null9797/halo-tv/releases/download/v4.3-halo/HaloTV-4.3-source.zip) · [Contributing](../CONTRIBUTING.md) · [Past releases](https://github.com/Null9797/halo-tv/releases)
