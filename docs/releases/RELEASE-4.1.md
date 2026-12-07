# HaloTV 4.1 正式版

从同一份源码构建 Standard、Guard 和 Lite。Standard 和 Guard 的内部版本号为 `317`，Lite 为 `162`。

## 桌面守护

- 移除「桌面守护设置」及系统设置打不开时弹窗里的「导出诊断信息」入口。仍可按页面提示到电视的系统设置查找刚才选中的项目。
- 分开显示默认桌面与守护服务的状态，按 Standard、Guard 和 Lite 实际支持的功能提供指引。自动恢复等辅助权限单独说明。

## 手机设置和儿童模式

- 修复用手机扫码调整 Dock 栏应用顺序后，部分情况下电视桌面要重启才同步的问题。
- 新设置的儿童观看规则默认使用「强制休息」。到点后会退出确认过的观看应用，并在系统允许时请求停止其后台进程。「答题续看」仍会尝试暂停当前媒体，方便答完后接着看。

## 桌面默认值与屏保

- 新设置默认使用大时钟和「轻弹」按键音。Standard 和 Guard 默认用「边框玻璃」焦点，Lite 默认用「高对比度」。恢复按键音「原声」，移除「铃音」和「木音」。
- 在线图片和在线视频屏保每次启动时随机选择内容。本地照片和本地视频选择「全部轮播」后，可以指定切换间隔。

## 如何升级

已安装 HaloTV 独立版的用户，可以在电视上打开「控制中心 → 软件更新」检查新版，或下载同版别的安装包覆盖升级。

[官网直链](https://halo-tv.pages.dev/#download) · [安装教程](https://github.com/Null9797/halo-tv/blob/main/INSTALL.md) · [完整源码 ZIP](https://github.com/Null9797/halo-tv/releases/download/v4.1-halo/HaloTV-4.1-source.zip) · [SHA-256 校验文件](https://halo-tv.pages.dev/updates/SHA256SUMS-4.1.txt)
