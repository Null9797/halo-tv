# HaloTV 手机助手 1.2.1

本次修复部分手机把 HaloTV 正式 APK 误报为「没有使用 HaloTV 官方签名」的问题。适用于 Android 8.0 及以上的手机，构建号 13。

## 更新内容

- 在线安装、本地 APK 导入和识别电视上已安装的 HaloTV，均直接验证 APK 的数字签名并核对官方证书指纹。
- 分别提示数字签名验证失败和证书不匹配。安装时仍核对包名、版别、版本、处理器架构和系统要求，在线安装还会比对官方清单的 SHA-256。

## 更新方式

打开「安装与调试」，点顶部「手机助手更新」。也可以从 [官网](https://halo-tv.pages.dev/assistant/) 或 [GitHub Release](https://github.com/Null9797/halo-tv/releases/tag/assistant-v1.2.1) 下载新版 APK 覆盖安装。

HaloTV 4.2.1 标准版、守护版和 Lite 版均通过验签。MuMu 已验证从助手 1.2 覆盖升级并启动，实体电视安装尚未复测。
