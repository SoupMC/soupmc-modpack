# SoupMC: Lunar Client install

Lunar already ships Fabric API, performance mods (Sodium and friends) and HUD mods natively. So the Lunar pack carries **only what Lunar does not have**.

## Install
1. In Lunar, select version **26.3** (Fabric).
2. Click the gear (bottom right corner) and open the **Mods** tab.
3. Drag **every .jar** from the zip's `mods/` folder into that tab.
4. If Lunar rejects a mod, it shows a screen with the reason. Write it down and see `README-troubleshooting.md`.

What the zip contains: BetterDrop, Command Hotkeys, Dropstack (Z key), FastChat, FastRecraft, Hide Item Name, HitDelayFix, Old Inventory, Fast Collect, Craft Predict, Smooth Packs, Skyboxify and the YACL library (required by Skyboxify).

## Use Lunar's native mods instead of
| PC pack mod | Lunar native |
|---|---|
| Perspective Mod | Freelook |
| CPS Display | CPS |
| DJTastyMod (coordinates and FPS) | Coordinates and FPS |
| ArmorStatusHUD | Armor Status |
| StatusEffectHUD | Potion Effects |
| Block Overlay | Block Outline |
| Sidebar Mod | Scoreboard |
| Waypoints | Waypoints |
| Nick Hider | Nick Hider (works on any server; the port only replaces names on Hypixel) |
| Full Bright | not in the Lunar zip (it changes the renderer's lighting and was not tested inside Lunar) |
| OverflowAnimations, PolySprint, PolyTime | Lunar's old animations, Toggle Sprint and Time Changer |

**Do not copy the PC pack files into Lunar** (Sodium, Polyfrost and the rest clash with what Lunar already has), and do not use the Lunar zip outside Lunar: without Lunar's Fabric API it fails with "incompatible mods".

## Textures

The pack downloads the optimized **PvP textures** by itself the first time you open the game (about 130 MB, in the background), and new ones as they come out. To use them, open **Options → Resource Packs**. If you delete one, it is downloaded again. To turn this off, set `"textures": false` in `config/soupmc-updater/config.json`.

To use one: **Options → Resource Packs**, move the pack you want to the right and click **Done**. The SoupMC server pack loads on top of it. Each texture pack can also be downloaded on its own in the Discord textures channel.
