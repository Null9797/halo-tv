# 参与 HaloTV

修复问题前，可以先在 [现有 Issues](https://github.com/Null9797/halo-tv/issues) 搜索电视型号或相关功能。反馈问题和提出功能建议请使用对应表单。提交 PR 时请说明实际使用场景，并尽量让一个 PR 只处理一项改动。

## 本地构建

从发布附件下载 [完整应用源码 ZIP](https://github.com/Null9797/halo-tv/releases/download/v5.4-halo/HaloTV-5.4-source.zip)，解压后按包内 README 配置 JDK 17 和 Android SDK 36。下载和构建的源码版本请在 PR 中注明。

```sh
./gradlew :app:assembleStandardRelease :app:assembleGuardRelease :lite:assembleRelease
./gradlew :app:testStandardDebugUnitTest :app:testGuardDebugUnitTest :lite:testDebugUnitTest
```

Android 电视的触控和遥控器焦点路径不同。改动界面时，请用方向键、确定和返回走一遍相关页面。涉及共享逻辑时，说明 Standard、Guard 和 Lite 分别验证了哪些路径。

请查看[许可范围](../LICENSE-SCOPE.md)，保留 [MIT 许可](../LICENSE-MIT.txt) 中的版权行和 [Aerial 来源说明](../docs/NOTICE.md)。提交前请检查改动里没有签名密钥、本机配置、真实二维码或个人日志。
