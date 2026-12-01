# 凡人修仙传 · 岚川院

> 平台版本 **0.1.15** · Cocos Creator **3.8.8** · TypeScript + HTML5 · Lamps 小游戏
>
> 页面标题：**岚川院 · 修仙主循环预览**（与平台作品名「凡人修仙传」为同一工程的不同阶段命名）

![游戏图标](图标/icon-source-2048.jpg)

---

## 一、项目简介

《凡人修仙传》是一款以「退潮纪」为背景的修仙题材剧情养成小游戏。

灵潮退去后，没有被正确记录的名字会被地下的「无名潮」卷走。被卷走的人不一定立刻死去，但会慢慢失去存在的证明：朋友记不起他，名册找不到他，留下的东西也没人知道属于谁。

玩家是岚川院最不起眼的外门弟子。入山第一天，你捡到一盏有缺口的铜灯——所有人都说你的同门许照野从未入过院，只有你和这盏灯还记得他。

你需要在调查、修炼、结交伙伴与资源经营之间做出选择：

1. 找到许照野去了哪里；
2. 证明他确实存在过；
3. 决定谁值得和你一起查下去。

---

## 二、核心玩法

| 系统 | 说明 |
| --- | --- |
| 灵根抽取 | 开局抽取灵根，不消耗资源；可通过广告获得额外刷新次数 |
| 章节剧情 | 第一至第六章主线已接入，包含灰牌入山、无名档案、内门封录等线索；选择会影响线索、关系、资源与后续入口 |
| 地图探索 | 主控面板进入区域大地图；到达地点触发事件，支持自动进入、到达确认、记录后手动进入三种模式；切换区域时加载/释放独立 Asset Bundle |
| 修炼成长 | 静修积累修为、灵力恢复、突破境界、战斗力计算；角色面板提供操作入口 |
| 伙伴招募 | 招募台独立开放，单抽 24 灵石、十连 216 灵石；人物总出率 6%，连续 29 抽未出人物时第 30 抽必得；已接入许照棠、苏晚潮、关砚秋、叶沉星四个招募池 |
| 伙伴培养 | 最多 3 名伙伴出战；静修、突破、好感成长、互动、礼物与支援会影响修行与剧情 |
| 法宝与淬炼 | 法宝词条、品质与数值档位、淬炼消耗与词条替换 |
| 挑战与经营 | 无名塔奇遇、PVE 挑战、委托任务、坊市经济循环 |
| 存档 | 三档本地存档；可用时通过平台云存档同步；支持存档位广告解锁 |
| 广告奖励 | 战斗复起、存档位解锁、灵根刷新、招募五连、结算双倍、淬炼砂补给、每日灵力恢复 |

### 已登记的核心角色

| 角色 | 定位 | 招募池 / 路线 |
| --- | --- | --- |
| 许照棠 | 治疗 / 家人线 | `qi_01` 池已接入，个人线 `qi_07` |
| 苏晚潮 | 调查 / 阵法线 | `qi_02` 池已接入，个人线 `qi_07` |
| 关砚秋 | 近战 / 试锋线 | `qi_03` 池已接入，个人线 `qi_08` |
| 叶沉星 | 炼器 / 法宝线 | `qi_06` 池已接入 |
| 沈知微 | 记录 / 证词线 | 资料已建立，招募池 `qi_11` 待开放 |
| 江晚绫 | 引潮 / 路线线 | 资料已建立，招募池 `qi_07` 待开放 |

---

## 三、技术栈

| 项目 | 内容 |
| --- | --- |
| 游戏引擎 | Cocos Creator 3.8.8 |
| 开发语言 | TypeScript |
| 运行形态 | 单页 HTML5 + 静态资源（`运行版/index.html`） |
| 平台接入 | Lamps 小游戏 Bridge（`window.LampsPlatform` / `window.LampsGame`） |
| 本地服务 | Python 3 `http.server`，端口 `8901` |
| 资源分包 | Cocos Asset Bundle（`assets/bundles/*`） |

---

## 四、目录结构

```text
11_凡人修仙传/
├─ README.md                  # 本文件
├─ 启动游戏.bat               # 一键启动本地 HTTP 服务并打开浏览器
├─ 运行版/                    # 可直接运行的完整游戏（约 68.6 MB / 189 个文件）
│  ├─ index.html              # 游戏入口（必须通过 HTTP 访问）
│  ├─ assets/                 # 构建后的图片、音频、分包与场景资源
│  ├─ lamps/                  # Lamps 平台能力脚本
│  │  ├─ game-rewarded-video-bridge.js    # 激励视频消息通道
│  │  └─ game-rewarded-video-platform.js  # window.LampsGame.showRewardedVideo
│  ├─ game-progress-bridge.js             # 云存档消息通道
│  ├─ game-progress-platform.js           # window.LampsPlatform 存档接口
│  ├─ game_icon.png
│  └─ release-manifest.json
├─ 源码/                      # Cocos Creator 工程源码（约 23.4 MB / 445 个文件）
│  ├─ assets/
│  │  ├─ scripts/core/        # 核心系统（剧情、战斗、成长、伙伴、存档等）
│  │  ├─ scripts/graybox/     # GrayboxBootstrap 主运行入口
│  │  ├─ resources/chapters/  # 第一至第六章剧情 JSON
│  │  ├─ bundles/             # 地图与系统分包资源
│  │  └─ release/             # 发布资源与音频
│  ├─ settings/
│  ├─ package.json
│  └─ tsconfig.json
├─ 美术/                      # 美术素材与源文件（约 9.2 MB / 230 个文件）
│  ├─ 游戏内美术/
│  ├─ 发布资源/
│  └─ 发布分包/
├─ 音频/                      # 音频与源文件（约 4.4 MB / 37 个文件）
│  ├─ 构建产物/
│  ├─ 源文件(mp3)/
│  └─ 源文件(ogg)/
├─ 图标/                      # 应用图标（512/256/192/128 PNG + 2048 JPG + favicon.ico）
└─ 交接文档/
   ├─ HANDOVER.md             # 交接说明：版本来源、重建步骤、已知问题
   └─ 原始文档/               # 21 份策划、剧情、美术与音频文档
```

---

## 五、快速开始

### 方式一：双击启动

双击项目根目录的 **`启动游戏.bat`**：

1. 切换到 `运行版/`；
2. 用本机 Python 启动只监听 `127.0.0.1` 的静态服务；
3. 自动打开 `http://127.0.0.1:8901/`。

关闭命令窗口即停止服务。

### 方式二：手动启动

```bat
cd 运行版
python -m http.server 8901 --bind 127.0.0.1
```

然后浏览器访问 <http://127.0.0.1:8901/>。

> **注意**：本作必须通过 HTTP 访问。直接双击 `运行版/index.html` 会白屏或出现模块加载错误。
>
> 端口 `8901` 被占用时，修改 `启动游戏.bat` 中的 `PORT` 变量即可。

### 环境要求

- Python 3（`py -3`、`python` 或本机 Anaconda 均可）；
- 现代浏览器（Chrome / Edge / Firefox）；
- 源码二次开发需要 Cocos Creator 3.8.8。

---

## 六、Lamps 平台能力接入

### 6.1 云存档：`window.LampsPlatform`

页面按顺序引入：

```html
<script src="./game-progress-bridge.js"></script>
<script src="./game-progress-platform.js"></script>
```

游戏逻辑只调用：

- `window.LampsPlatform.saveGameProgress(progress)`
- `window.LampsPlatform.getGameProgress()`

云端进度为正式档，本机只做缓存；普通浏览器没有平台能力时才使用纯本机存档。

### 6.2 激励视频：`window.LampsGame`

页面按顺序引入：

```html
<script src="lamps/game-rewarded-video-bridge.js"></script>
<script src="lamps/game-rewarded-video-platform.js"></script>
```

游戏逻辑只调用：

```ts
const result = await (window as any).LampsGame.showRewardedVideo({
  source: "revive",
});
if (result.ok === true) {
  // 发奖
}
```

接入约定：

- 只认 `result.ok === true`。调用发出、广告开始播放都不算发奖；
- 失败展示 `result.message`；没有 `message` 时使用「观看视频失败，请重试」；
- 同一时间只允许一条激励流程；`code === "2005"` 时不重复调用、不发奖、不立即重试；
- 官方包等待父页面回包的超时为 **180 秒**，不要改回 15 秒；
- 游戏标识由父页面补齐，子页面不要传 `gameId` / `workSessionId`；
- 不要自己调用 `callHost`，也不要自行向父页面发送广告消息。

> 本能力只挂在 `window.LampsGame` 上；进度等其他能力仍走 `window.LampsPlatform`，两者不要混用。

### 6.3 本地联调

本地普通浏览器没有平台父页面，点击广告不会模拟发奖。联调请使用 `lamps-dev-tool` 生成 `lamps-devtool.html`，由 mock 父页面返回 `ok` / `message` / `code`，验证：

- 能拉起广告；
- 看完且 `ok === true` 才发奖；
- 中途关闭或失败不发奖；
- 广告进行中重复点击返回 `2005`。

### 6.4 上传到 Lamps 平台

1. 在创作者平台「设置」→「开发设置」创建认证 Key，立即复制；
2. 写入项目根目录 `.lamps/auth-key`（该文件已被 `.gitignore` 排除，不会提交）；
3. 已有作品 id 保存在 `.lamps/work-session-id`，更新时直接复用以避免新建作品；
4. 打包上传：将 `运行版/` 的内容压成 ZIP，确保 **`index.html` 位于包根目录**，再调用：

```text
POST https://lamps-api.hoorahgo.com/creator/openapi/upload
Header: auth_key: <认证 Key>
Form:   file=<zip 或单 html>
        worksSessionId=<已有作品 id>
```

上传后进入平台审核。

---

## 七、源码开发与构建

1. 使用 **Cocos Creator 3.8.8** 打开 `源码/`；
2. 首次打开会重建 `library/`、`temp/` 缓存；
3. 构建目标为 `lamps-release`，产物结构与 `运行版/` 对应；
4. 重新构建后请对照 `运行版/` 检查以下交付修补，否则首屏可能缺脚本或图标 404：
   - 补齐 `game-progress-bridge.js`、`game-progress-platform.js`；
   - 补齐 `game_icon.png`；
   - 将 `index.html` 中的 `href="../game_icon.png"` 改为 `href="./game_icon.png"`；
   - 确认激励视频两个脚本按 bridge → platform 顺序引入。

### 主要源码入口

| 文件 | 作用 |
| --- | --- |
| `源码/assets/scripts/graybox/GrayboxBootstrap.ts` | 主运行入口与界面流程 |
| `源码/assets/scripts/core/RewardedAdService.ts` | 激励视频统一调用（`window.LampsGame`） |
| `源码/assets/scripts/core/GameProgressCloud.ts` | 云存档（`window.LampsPlatform`） |
| `源码/assets/scripts/core/StoryEngine.ts` | 剧情引擎 |
| `源码/assets/scripts/core/SaveManager.ts` | 三档存档与迁移 |
| `源码/assets/scripts/core/CompanionSystem.ts` | 伙伴好感、编队与支援 |
| `源码/assets/scripts/core/SummonSystem.ts` | 招募池与抽卡 |
| `源码/assets/scripts/core/EquipmentForgeSystem.ts` | 法宝词条与淬炼 |
| `源码/assets/scripts/core/MapBundleManager.ts` | 区域地图分包加载/释放 |

---

## 八、美术与音频

- `美术/游戏内美术/`：`assets/resources/art/` 的 170 个文件（背景、立绘、UI）；
- `美术/发布资源/`：`assets/release/resources/` 的 26 项（构建实际引用版本）；
- `美术/发布分包/`：`assets/release/bundles/` 的 34 项；
- 首屏背景：`bg_lanchuan_gate_dawn`（构建内为 `.jpg`，游戏内美术目录为同名 `.png`）；
- 音频：6 个逻辑音频（2 BGM + 4 音效），`音频/` 下共 24 个文件，同名 `.mp3` / `.ogg` 为同一段音频的两种编码。

---

## 九、文档

| 文档 | 内容 |
| --- | --- |
| [交接文档/HANDOVER.md](交接文档/HANDOVER.md) | 版本来源、目录结构、重建步骤、验证范围与已知问题 |
| `交接文档/原始文档/开发进度_七阶段.md` | 七阶段开发进度与已接入系统 |
| `交接文档/原始文档/剧情包_易懂版_v0.3_多女主与伙伴招募.md` | 世界观、人物与后续剧情规划 |
| `交接文档/原始文档/策划案_炼气阶段成长循环与难度优化_落地开发方案.md` | 炼气阶段成长循环 |
| `交接文档/原始文档/策划案_爬塔奇遇与商业经济循环.md` | 爬塔、奇遇与坊市经济 |
| `交接文档/原始文档/美术资源总清单_当前开发版_2026-10-01.md` | 美术资源清单 |
| `交接文档/原始文档/音频资源生成提示词_最小复用版.md` | 音频生成与复用说明 |

原始文档为原工程原样副本，个别相对链接指向未随包交付的目录，属历史引用，不影响当前运行。

---

## 十、版本记录

| 日期 | 版本 / 提交 | 说明 |
| --- | --- | --- |
| 2026-10-09 | 0.1.15 | 当前运行版构建（`lamps-release-20261009-181503`） |
| 2026-11-13 | 交付包 | 整理为 `11_凡人修仙传` 交付副本，补齐缺失脚本与图标 |
| 2026-12-01 | 激励视频迁移 | 旧 `window.LampsPlatform.showRewardedVideo` 迁移为 `window.LampsGame.showRewardedVideo`；引入官方 bridge/platform（180 秒超时）；移除本地预览模拟；严格按 `ok === true` 发奖 |
| 2026-12-01 | 平台上传 | 更新作品「凡人修仙传」，`gameReviewId` 见平台审核记录 |
| 2026-12-01 | GitHub | 初始化仓库并推送 `main` 分支 |

---

## 十一、已知问题与限制

- 页面标题「岚川院 · 修仙主循环预览」与平台作品名「凡人修仙传」不同，属同一工程不同阶段命名，不是拿错包。
- 未做全流程通关、存档兼容、长时间挂机与真机/微信环境测试；以上结论以 `交接文档/HANDOVER.md` 为准。
- 重新构建后可能出现桥接脚本、图标缺失与图标路径 404，需按「源码开发与构建」章节补齐。
- 本地普通浏览器没有平台父页面，激励视频不会模拟发奖；请使用 `lamps-dev-tool` 的 mock 父页面联调。
- `音频/` 中同名 `.mp3` 与 `.ogg` 是同一段音频的两种编码，不是重复资源。
- 认证 Key 只存放在本机 `.lamps/auth-key`，不会提交到版本库；请勿把 Key 写进游戏代码或公开仓库。

---

## 十二、仓库

GitHub：<https://github.com/Xipho19/The-Mortal-into-Immortal>

```bash
git clone https://github.com/Xipho19/The-Mortal-into-Immortal.git
cd The-Mortal-into-Immortal/运行版
python -m http.server 8901 --bind 127.0.0.1
```

然后访问 <http://127.0.0.1:8901/>。
