# Xiuxian Game Cocos Starter

This folder is the playable first-version foundation for the single-player cultivation game.
It follows the Cocos Creator 3.8.8 project layout and now supports the v0.3 story slice:
chapters 1-6, the chapter event chain, local progression, relationship data, an
independent spirit-stone summon system, and area Asset Bundles.

## Target Canvas

- Platform canvas: `390x844`, portrait
- Runtime design resolution: `390x844` with `ResolutionPolicy.SHOW_ALL`
- UI content width: `358px` with `16px` left and right margins
- Safe area reserve: `18px` at the top and bottom
- All new screens and art previews must be checked at the exact target canvas before integration

## Current Slice

- Chapters: `qi_01` / 灰牌入山, `qi_02` / 没有这个人, `qi_03` / 石台还名,
  `qi_04` / 空床有主, `qi_05` / 灯照旧声, `qi_06` / 雨夜收簿
- Flow: spiritual-root selection -> map hub -> moving map -> event trigger -> dialogue/choices/battle/reward -> chapter unlock
- Persistence: three local save slots through `sys.localStorage`
  (`xiuxian_game_save_v3_slot_1` to `xiuxian_game_save_v3_slot_3`), an active-slot marker,
  legacy save migration, and save schema v4 for summon progress. When the Lamps host is
  available, `SaveManager` uploads the active slot through
  `window.LampsPlatform.saveGameProgress` and attempts cloud restore through
  `getGameProgress`; local storage remains the immediate write path and the fallback when
  the host is unavailable or the request fails.
- Opening build: three locally generated spiritual-root candidates; the player locks one
  for free, and the selected result survives restart and chapter replay
- Event trigger modes: automatic, arrival confirmation, and manual task-recording mode
- Progression: cultivation, breakthrough, battle power, equipment affixes, tempering gate,
  NPC favor levels, and spirit-stone companion summons with up to three active companions
- Art: chapter and map assets load from area bundles when available; missing files fall back to
  graybox panels, labels, or legacy `assets/resources/art` resources

## Open In Cocos Creator

1. Open `cocos-project` from the Cocos Creator Dashboard.
2. Open `assets/scenes/Main.scene`.
3. Press Preview. The scene already contains `GameRoot` with
   `assets/scripts/graybox/GrayboxBootstrap.ts` attached.

If the Dashboard does not accept this hand-written starter as a project, create a blank
TypeScript 2D project in Cocos Creator 3.8.x and copy the `assets` folder, `package.json`,
and `tsconfig.json` from this starter into it. Keep any generated project metadata from
Cocos Creator that is not present here.

For a hosted web build, load `preview/game-progress-bridge.js` and
`preview/game-progress-platform.js` after the existing Lamps bridge/platform scripts.
The scripts are also packaged as the `game-progress` Codex skill under
`.agents/skills/game-progress/assets/`.

## Resource Loading

Chapter JSON files are under `assets/resources/chapters/` and are loaded with runtime paths
such as `chapters/qi_01`, `chapters/qi_02`, and `chapters/qi_03`.

Area bundles are under `assets/bundles/`:

- `world_map`: region map background
- `common_items`: persistent item and common character resources
- `map_outer`: outer courtyard
- `map_library`: library rear corridor and chapter two enemy
- `map_market`: market placeholder area
- `map_rear_mountain`: chapter three placeholder area
- `map_inner_sect`: chapter six archive courtyard and seal warden
- `system_forge`: forge visuals and affix presentation

Chapter 4 uses three evidence flags (`qi04_evidence_herb`,
`qi04_evidence_bed`, `qi04_evidence_archive`) and an automatic branch node to
resolve the public argument. Chapter 5 writes `artifact_awakened` and
`artifact_second_affix_slot`, which unlocks the `照伪` affix and a fourth
equipment affix slot.

Chapters 1-3 already open the `xu_zhao_tang` (许照棠), `su_wan_chao` (苏晚潮), and
`guan_yan_qiu` (关砚秋) summon pools as their chapter rewards. Chapter 6 writes the
original-witness evidence flags and can open the `ye_chen_xing` (叶沉星) summon pool
when the player shares the ledger. The story never forces a character into the team:
the independent summon panel spends spirit stones to obtain them. `shen_zhi_wei`
(沈知微) and `jiang_wan_ling` (江晚绫) remain registered in
`assets/scripts/core/CharacterRegistry.ts` for later chapter hooks.

The summon rules are:

- Main chapters unlock individual `summon_<npcId>` content entries.
- The bottom `招募` tab is available independently from the chapter scene.
- A single draw costs 24 spirit stones; a ten-draw costs 216.
- Unowned partners have higher draw weight; duplicate contracts become one favor point
  and a `duplicateCount` for future affinity rewards.
- The thirtieth draw guarantees a character when the previous 29 draws did not produce one.
- Character sub-rates are 3% for male characters and 1% for female characters; the
  character event rate is the highest configured gender rate for the active banner
  (3% when both genders are available), rather than adding the sub-rates together.
- A fresh save prioritizes one unowned partner on the first draw only; after that,
  the thirtieth draw guarantees a character when the previous 29 draws did not
  produce one.

The readable story and character package is
[剧情包_易懂版_v0.3_多女主与伙伴招募.md](剧情包_易懂版_v0.3_多女主与伙伴招募.md).

See [开发进度_七阶段.md](开发进度_七阶段.md) and
[美术资源统一生成表_七阶段后续.md](美术资源统一生成表_七阶段后续.md) for the current
implementation state and the next asset batch.

## First Acceptance Check

Preview at exactly `390x844`. The chapter title and all primary actions must remain inside
the canvas with no horizontal overflow, clipped labels or overlapping controls. Then the tester
should be able to:

1. Review three spiritual-root candidates and lock one.
2. Reload or replay and confirm the same candidates and selected root remain.
3. Open the outer courtyard map and move the player to the west corridor.
4. Test automatic, confirmation, and manual event trigger modes.
5. Read the first chapter and pick either branch at the first choice.
6. Finish or intentionally fail the wooden-puppet graybox battle.
7. Finish chapter one, enter the library from the regional map, and start chapter two.
8. Confirm library bundle assets and chapter two reward assets load.
9. Finish chapter two, open the rear mountain region, and start chapter three.
10. Finish chapter three, return to the library, and start chapter four.
11. Collect all three chapter-four evidence types and confirm the constructed-argument branch.
12. Finish chapter four, travel to the herb garden, and start chapter five.
13. Complete chapter five and confirm the awakened lamp flag plus the second affix slot.
14. Enter the inner sect, complete chapter six, and confirm the ledger branch.
15. Confirm chapters 1-3 open the Xu Zhaotang, Su Wanchao, and Guan Yanqiu pools; then
    choose shared ledger in chapter six, open Ye Chenxing's summon pool, and confirm the
    summon tab shows all currently opened pools before any draw.
16. Spend spirit stones on a single draw or ten-draw, confirm a new partner enters the
    companion summary, and confirm a duplicate increases favor and `duplicateCount`.
17. Open the character panel and test cultivation, breakthrough, forge gate, favor, and
    companion summary.
18. Reload and confirm chapter, map, inventory, relationship, summon, companion, artifact,
    and progression state persist.

Chapters 7-13 remain locked in the current v0.3 slice. Their summon-pool opening conditions
and relationship hooks are
already documented in the story package, so later chapter JSON can add content without
changing the save schema. Replacing the PNG files in the documented bundle paths
should not require changing the story flow.
