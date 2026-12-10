# HaloTV电视桌面 4.3.1 正式版

修复标准版和守护版设置二级菜单偶发丢失遥控器焦点的问题。

- 打开天气、布局、性能模式等选择菜单时，优先聚焦当前可用设置项。白底表示遥控器所在的选项，勾表示已经保存的值。
- 系统临时切走焦点时，菜单重新接收遥控器后会恢复到刚刚停留的选项。即使方向键或确认键先到，也会先恢复焦点。
- 按返回会回到原设置行。灵动岛等共用选择菜单也使用这套焦点处理。

相关反馈 [#134](https://github.com/Null9797/halo-tv/issues/134)、[#136](https://github.com/Null9797/halo-tv/issues/136)、[#140](https://github.com/Null9797/halo-tv/issues/140)。

## 下载和升级

请在电视上打开「控制中心 → 软件更新 → 检查更新」，或下载相同版别覆盖安装。标准版和守护版构建号为 361，轻量版为 203。轻量版使用独立设置界面，此次随版本同步打包。

[官网下载](https://halo-tv.pages.dev/#download) · [安装指南](https://halo-tv.pages.dev/help/update-and-setup.html) · [4.3 完整更新记录](https://halo-tv.pages.dev/help/release-4.3.html) · [手机助手](https://halo-tv.pages.dev/assistant/)

## 验证

在 Android TV 模拟器验证了标准版和守护版从 4.3 覆盖安装，以及天气和布局菜单的上下移动、保存和返回。另用自动测试模拟焦点中断，确认恢复后仍能继续操作。出现过问题的电视请按原步骤复测。
