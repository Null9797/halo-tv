# HaloTV 6.0 正式版许可范围

适用于标准版、守护版 498 和 Lite 329。具体条款见 LICENSE-HaloTV.md 第 1.0 版。只对维护者有权许可的独立原创内容适用，文件路径均相对于本源码包根目录。

## 6.0 神奇壁纸

以下新增文件中由 HaloTV 独立创作且有权许可的部分，以及相应的 Lite 共享实现适用上述范围。萌宠随动沿用本项目的生成式美术素材。方块漫游仅在设备上读取应用图标，第三方图标及商标归各自权利人所有。

- app/src/main/java/app/orchard/tv/system/StoryView.kt
- app/src/main/java/app/orchard/tv/system/SceneCards.kt
- app/src/main/java/app/orchard/tv/system/SceneFrost.kt
- app/src/main/java/app/orchard/tv/system/DuoScene.kt
- app/src/main/java/app/orchard/tv/system/BlockScene.kt
- app/src/main/res/drawable-nodpi/duo_*.webp
- lite/src/main/res/drawable-nodpi/duo_*.png

## 延续 5.0 的范围

- app/src/main/java/app/orchard/tv/ui/home/GridNeighbours.kt
- app/src/test/java/app/orchard/tv/ui/home/GridNeighboursTest.kt
- 本范围清单的原创说明。

## 5.1 新增范围

本次新增的原生场景选择、山海一日画面、黑胶唱片、神奇效果光影、天气绘制与相应测试中的独立原创部分包括以下文件。

- app/src/main/java/app/orchard/tv/system/Landscapes.kt
- app/src/main/java/app/orchard/tv/system/LandscapeCanvas.kt
- app/src/main/java/app/orchard/tv/system/VinylScene.kt
- app/src/main/java/app/orchard/tv/system/MagicFlow.kt
- app/src/main/java/app/orchard/tv/ui/home/MagicWeatherLayer.kt
- app/src/test/java/app/orchard/tv/system/LandscapesTest.kt

包括以上文件在相应版本内实际使用的编译实现，以及 Lite 构建时由这些文件同步生成的对应实现。Lite 不含 Compose 的 GridNeighbours 实现。测试文件只随源码提供。文件中的上游代码、从已有 MIT 内容抽取或改写的部分、独立第三方贡献及其他权利人的内容一律按其原许可处理。

## 既有授权与用户权利

- 个人及家庭可免费使用。允许个人非商业学习、研究、修改与自用编译。可以按协议第三条免费分享上述未修改的完整官方安装包，请注明版本和官方来源。
- 未经授权，不得对外提供包含受限内容的修改版，不得将受限内容用于商业销售、广告、会员付费、商业预装或批量刷机销售。经授权对外提供此类修改版时按第四条提供相应源码。
- 不得冒充 HaloTV 官方。品牌名称、Logo、应用横幅及原创设计素材见协议第六条，仅限维护者依法享有权利的部分。用户媒体、第三方应用图标、专辑封面及在线壁纸素材的权利归各自权利人。
- 既有 MIT 代码、对其所作的普通补丁及其他未列入本范围的既有许可内容不因本清单改变。MIT 全文与原版权行见源码 LICENSE-MIT.txt 或安装包 assets/licenses/Aerial-MIT.txt。独立行使既有权利无需另行授权。
- 第三方组件各自适用原条款，见源码 NOTICE.md 与安装包 assets/licenses/。手机助手和其他独立项目不属于本次许可范围。未经核实的旧素材不纳入新增独占范围。
