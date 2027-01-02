# HaloTV 6.1 正式版

这次更新集中在日常使用最频繁的几个动作。按遥控器切换应用、下拉找应用、换一段本地视频，晚上打开设置，都有了调整。

## 桌面和遥控器

- 新增「设置 → 显示与性能」。外观可固定浅色、深色，或按电视本地时间自动切换，早上 7 点到晚上 7 点使用浅色。标准版和守护版的性能模式也移到这里。[#257](https://github.com/Null9797/halo-tv/issues/257)
- 恢复单次切换时的柔和弹簧动效，连续按键和快速反向时从当前位置跟随焦点。保留「神奇效果」底部映光和自定义图标取色，减少方块漫游等壁纸的重复绘制。[#260](https://github.com/Null9797/halo-tv/issues/260)、[#261](https://github.com/Null9797/halo-tv/issues/261)
- 下拉应用列表时按可用高度安排完整行，改善部分五列布局只显示三排、底部留白和翻页截断。需要更醒目的焦点，可在「遥控与交互 → 选中样式」选择高对比度。[#266](https://github.com/Null9797/halo-tv/issues/266)、[#271](https://github.com/Null9797/halo-tv/issues/271)
- 低配设备上的控制中心保留轻量玻璃高光。节日礼物盒跟随快捷图标配色，选中后提示用途和关闭入口。[#254](https://github.com/Null9797/halo-tv/issues/254)、[#270](https://github.com/Null9797/halo-tv/issues/270)

## 壁纸、屏保与家庭

- 标准版和守护版手动选定本地视频后，停止此前的自动换片计划。优化连续跨排时的视频暂停与恢复，遇到长时间无新画面时尝试恢复播放。
- 桌面续播屏保隐藏壁纸名和文件名，修正视频规格确认框中文字难以辨认的问题。减少屏保文字定时移动的绘制开销。[#264](https://github.com/Null9797/halo-tv/issues/264)
- 儿童桌面可选择使用普通桌面壁纸。改善从其他应用返回桌面后第一次按方向键没有响应的问题。[#262](https://github.com/Null9797/halo-tv/issues/262)

## 手机管理

- 补齐静态壁纸、本地视频的上传入口，删除本地视频改为在管理页确认并等待电视返回结果。
- 同步发布安卓助手 4.1 和 iOS 助手 3.1，改善选好照片或视频后上传无响应的问题。iOS 安装包仍需自行签名。[#269](https://github.com/Null9797/halo-tv/issues/269)

## 兼容性改进

- 补充华为智慧屏系统设置和网络入口，改善长虹部分固件的权限页面异常。系统明确限制守护权限时，减少重复尝试。[#268](https://github.com/Null9797/halo-tv/issues/268)、[#263](https://github.com/Null9797/halo-tv/issues/263)、[#265](https://github.com/Null9797/halo-tv/issues/265)
- 修正音量按键监听中断后的状态判断。系统任务页无法唤起时保留操作面板并提示。[#256](https://github.com/Null9797/halo-tv/issues/256)、[#191](https://github.com/Null9797/halo-tv/issues/191)
- 针对部分小米电视 4 的启动崩溃调整离屏缩图处理。Lite 优化旧版 Android 的联网协议选择及天气重试提示。[#272](https://github.com/Null9797/halo-tv/issues/272)、[#234](https://github.com/Null9797/halo-tv/issues/234)、[#267](https://github.com/Null9797/halo-tv/issues/267)

请按原版别覆盖升级，保留应用数据。标准版和守护版为 504，轻量版为 335。机型相关调整仍需在反馈设备上验证，系统权限、联网和视频解码能力取决于具体固件。
