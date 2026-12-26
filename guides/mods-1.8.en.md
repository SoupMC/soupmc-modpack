# SoupMC 1.8.9: what each mod does

| Mod | What it does | Key / command |
|---|---|---|
| HitDelayFix | Removes the 10-tick delay after a missed swing. No auto-clicking, no extra reach. **Some servers may see it as an advantage: check the rules.** | `/hitdelayfix on/off`, `/hitdelaydebug on/off/reset` |
| BetterDrop | Locks items against dropping, in hand and inside inventories | `/lockitem <id>`, `/locktype INVENTORY/HOTKEY/BOTH`, `/toggledropinfo` |
| Dropstack | Drops the whole stack in hand (respects BetterDrop) | **Z** |
| FastChat | Chat without the black background behind lines | - |
| FastRecraft | 4 soup recipes: cactus, cocoa, pumpkin seeds and flowers. The server decides | - |
| Perspective Mod | Freelook: turns only the third-person camera | **F**, `/perspectivemod hold/press` |
| CPS Display | Clicks per second on screen | **P**, `/cpsdisplay`, `/cpsd` |
| DJTastyMod | Box with XYZ, facing and FPS | `/djtasty settings/details/position` |
| ArmorStatusHUD | Armour and held item with durability | `/armorstatus` |
| StatusEffectHUD | Effect list with timers | `/statuseffect` |
| Sidebar Mod | Scoreboard with scale, colour and position | `/sidebarmod` |
| Block Overlay | Outline and fill of the targeted block | `/blockoverlay` |
| Command Hotkeys | Key combo that sends a command | `/cmdhotkeys`, `/commandhotkeys`, `/cmdhk`, `/chk` |
| Waypoints | World markers per server and dimension (multiplayer only) | **;** creates, **`** opens the menu |
| Nick Hider | Replaces names with aliases | `/nickhider` |
| Full Bright | Everything lit in caves and at night. Starts on | **Y**, `/fullbright` |
| Hide Item Name | Hides the item name above the hotbar when switching slots | `/itemname` |
| SoupMC Updater | When the game opens it checks for a new pack version, shows what's new and asks if you want to update. It downloads only what changed, signed and checked, and never touches your own mods. In `config/soupmc-updater/config.json`, `"enabled": false` turns it off and `"silent": true` updates without asking | - |
| Simple Voice Chat (unofficial build) | Proximity voice chat, on servers that have it. Our own unofficial build of henkelmax's mod, made for 1.8.9: if something breaks, tell SoupMC and not the author of the mod | **V** |

## Third-party mods (downloaded from Modrinth)
Their menu opens with **Right Shift**. They download the OneConfig library on first start.

| Mod | Purpose |
|---|---|
| PolyPatcher | performance and fixes for 1.8.9 |
| OverflowAnimations | 1.7 animations |
| VanillaHUD | movable, resizable game HUD |
| PolySprint | toggle sprint and sneak |

## Left out, and why
- **OptiFine:** its author does not allow others to distribute it. If you want it, download it from the official site (<https://optifine.net>) and put it in `mods`. We have not tested it with the pack yet.
- **PolyTime:** without setup it freezes the game at noon.
- **Old inventory and Fast Collect:** 1.8.9 already works that way.
