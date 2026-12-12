# 屏保独立亮度（基于 HaloTV 4.5）

对应 Issue：#168。补丁只增加屏保亮度功能，不修改版本号、签名、Manifest、安装脚本或已发布的 APK/ZIP。

## 行为

- 在屏保设置中增加“原亮度 / 30% / 50%”，默认“原亮度”，保持现有行为。
- 百分比以进入屏保前一刻的亮度为基准。例如系统亮度为 96/255 时，30% 和 50% 分别约为 29/255、48/255。
- 退出 HaloTV 屏保或唤醒系统 Dream 时，恢复原亮度及自动/手动亮度模式。
- 调光前同步保存恢复信息；重复进入不会把已降低的亮度当作原亮度。进程异常退出或升级后，应用下次初始化时重试恢复。
- 目标亮度不为 0。设备不支持调节时隐藏设置项；选择“跟随系统”的固件屏保不由本补丁调光。

## 应用补丁

基于官方 `HaloTV-4.5-source.zip` 解压后的源码根目录：

```sh
git apply /path/to/screensaver-brightness-4.5.patch
```

构建与测试：

```sh
./gradlew :app:testStandardDebugUnitTest :app:testGuardDebugUnitTest :lite:testDebugUnitTest
./gradlew :app:assembleStandardRelease :app:assembleGuardRelease :lite:assembleRelease
```

## 实现范围

- Standard / Guard 共用 `ScreensaverBrightness`，接入桌面内屏保和 `AerialDream`。
- Lite 复用同一个核心类，并接入自己的屏保生命周期和设置页。
- `Brightness.set()` 是新增的绝对亮度入口，复用已有的标准 Android 与厂商亮度后端；原有 `adjust()` 未改动。
- 五种现有语言资源同步增加设置名称和说明。手机网页设置不在本补丁范围内。

## 验证

补丁包含 Standard/Guard 与 Lite 的恢复逻辑回归测试，覆盖原亮度默认值、30%/50%、精确值及自动模式恢复、重复进入、启动恢复、恢复失败重试和非零最低目标。

Standard 测试版已在 SK-L1002（Android 9）上替换安装并实测：

- 通过“壁纸与屏保”设置页选择 30%，手动亮度为 96 时，进入屏保降到 29，按确定键恢复到 96。
- 选择 50% 时，进入屏保从 96 调到 48；按键后恢复 96，并恢复进入前的自动亮度模式。
- 重复进入屏保仍使用最初保存的亮度，不会把降低后的值当成原亮度。
- 屏保中强制停止应用后，下次启动会恢复原亮度。

以上真机结果只代表已测试的 Standard 与 SK-L1002。Guard、Lite 以及其他设备的厂商亮度接口和实际背光表现仍需分别验证。
