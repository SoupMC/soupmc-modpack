# SoupMC: what each mod does

PC = PC pack, PHONE = phone pack (Pojav), LUN = Lunar pack.

## Ports of the 1.8.9 HG/PvP mods (source in `mods-src/`, original author of the ports: Daarkey)
| Mod | What it does | Key / command | PC | PHONE | LUN |
|---|---|---|---|---|---|
| HitDelayFix | Removes the 10-tick delay after a missed swing (on 1.8.9 the next click already hit). It only resets the client's `missTime`: no auto-clicking, no extra reach. **Some servers may see it as an advantage: check the rules.** | `/hitdelayfix on/off`, `/hitdelaydebug on/off/reset` | yes | yes | yes |
| BetterDrop | Locks items against dropping (Q and Ctrl+Q, in and out of inventories) | `/lockitem <1.8.9 id or name>`, `/locktype INVENTORY/HOTKEY/BOTH`, `/toggledropinfo` | yes | yes | yes |
| Dropstack | Drops the whole stack in hand (respects BetterDrop) | **Z** | yes | yes | yes |
| FastChat | Chat without the black background behind lines | - | yes | yes | yes |
| FastRecraft | 4 shapeless soup recipes (singleplayer or servers with the mod only) | - | yes | yes | yes |
| Perspective Mod | Freelook: turns only the third-person camera | **F** (hold or toggle), `/perspectivemod hold/press` | yes | yes | native |
| CPS Display | `[left | right] CPS` on screen | **P** opens settings, `/cpsdisplay`, `/cpsd` | yes | yes | native |
| DJTastyMod | Box with XYZ, facing and FPS | `/djtasty settings/details/position` | yes | yes | native |
| ArmorStatusHUD | Armour and held item with durability | `/armorstatus config` | yes | yes | native |
| StatusEffectHUD | Effect list with timers | `/statuseffect config` | yes | yes | native |
| Sidebar Mod | Scoreboard with scale, colour, position and the "Pinned bottom (Lunar)" mode | `/sidebarmod` | yes | yes | native |
| Block Overlay | Outline/fill of the targeted block (Vanilla, Side, Full) | `/blockoverlay` | yes | yes | native |
| Command Hotkeys | Key combo that sends a command (reads the same `CommandHotkeys.json`) | `/cmdhotkeys`, `/commandhotkeys`, `/cmdhk`, `/chk` | yes | yes | yes |
| Waypoints (Fyu) | World markers per server and dimension (multiplayer only) | **;** creates, **`** opens the menu | yes | yes | native |
| Nick Hider | Replaces names with aliases (learns names only on Hypixel, like the original) | `/nickhider` | yes | yes | native |
| Full Bright | Everything lit in caves and at night, like 1.8.9 brightness 100. Starts on. | **Y**, `/fullbright` | yes | yes | - |
| Hide Item Name | Hides the item name above the hotbar when switching slots | `/itemname` | yes | yes | yes |
| Old Inventory (vaapey) | 1.8-style inventory: no recipe book, centred, cursor in the middle | - | yes | yes | yes |
| Fast Collect (vaapey) | Double click gathers matching items instantly (1.7). On phones: double tap up to 300 ms and, in touch mode, gathers in the same slot | - | yes | yes (tuned) | yes |
| Craft Predict (SoupMC) | The craft result (cocoa, cactus, pumpkin, flower and mushroom soup, and any other craft) shows up the moment the grid is right, without waiting for the server. It learns the server's crafts each session (recipe book and server answers). The server still decides: if it refuses, the result goes away and the mod does not repeat the mistake. No auto clicking and no extra packets | `/craftpredict`, `/craftpredict on/off` | yes | yes | yes |
| Smooth Packs (SoupMC) | When the server sends its resource pack, the game stays visible behind a light blur with a thin loading bar, instead of the red screen. The pack of the server stays ready: leaving and coming back reloads nothing, and the next time you open the game the SoupMC one (or the one of the last server, if you do not play on SoupMC) loads together with Minecraft. The server gets the same answers as always. In `config/smooth-packs/config.json`, `"overlay": false` brings the red screen back and `"keepServerPacks": false` turns off the ready pack | (none) | yes | yes | yes |
| SoupMC Updater (SoupMC) | When the game opens it checks whether a new pack version is out, shows what's new and asks if you want to update. It downloads only what changed (signed and hash checked) and never touches your own mods and resource packs, your server list or your scoreboard. On Windows it finishes when you close the game. On Lunar, the Modrinth App and the CurseForge app it only tells you and opens the download page. It also downloads the SoupMC textures that are missing from your resource pack folder. In `config/soupmc-updater/config.json`, `"enabled": false` turns off the new version check, `"silent": true` always updates silently, without asking (that is what the "Always silent update" button turns on, set it back to `false` to turn it off), and `"textures": false` turns off the texture download | (none) | yes | yes | notice only |

On first start, Perspective unbinds **F** from "swap item with offhand" and CPS Display unbinds **P** from "Social Interactions" (as on 1.8.9). To get those back, bind another key in *Options → Controls*.

## Third-party mods (downloaded from Modrinth, versions in `packs/lock.json`)
| Mod | Purpose | PC | PHONE | LUN |
|---|---|---|---|---|
| Fabric API, Fabric Language Kotlin, Mod Menu, YetAnotherConfigLib | libraries (Mod Menu = "Mods" button) | yes | yes | YACL only (Lunar ships Fabric API) |
| OneConfig + PolyCompose | Polyfrost base (menu: **Right Shift**) | yes | yes | - |
| VanillaHUD | movable, resizable game HUD | yes | yes | native |
| PolySprint | toggle sprint/sneak | yes | yes | native |
| PolyTime | client-side time of day (OneConfig menu) | yes | yes | native |
| OverflowAnimations | 1.7/1.8 animations | yes | yes | native |
| Sodium, Lithium, FerriteCore, Entity Culling | performance | yes | yes | native |
| ImmediatelyFast | HUD/text performance | yes | - | native |
| Podium | lets Sodium run on Pojav-based launchers | - | yes | - |
| Skyboxify | OptiFine-format texture skies (`/skyboxify`) | yes | yes | yes |
| Organize | resource pack folders | yes | yes | - |
| Iris | shaders (optional) | optional | - | - |
| Dynamic FPS | lowers FPS while minimised (optional) | optional | optional | - |

## Left out, and why
- **Powns Coords HUD:** the port's source is in `mods-src/pownscoordshud`, but it is not packed: it was a second coordinates box in the same corner as DJTastyMod (which also shows FPS).
- **Simple Voice Chat:** only works if the network runs the voice plugin. Out by default. If the network starts using it, just add the Modrinth jar.
- **In-Game Account Switcher (IAS):** stores Microsoft account tokens. Not distributed; login stays with the launcher.
- **ModernFix:** there is no Fabric build for 26.3 on Modrinth (checked 2026-12-19).
