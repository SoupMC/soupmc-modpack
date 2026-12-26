# SoupMC: common problems

## Where `latest.log` lives
Almost every problem is solved by reading the start and the end of `latest.log`. Its first line shows the loader version:
`Loading Minecraft 26.3 with Fabric Loader 0.20.1`.

| Launcher | File |
|---|---|
| Official launcher | `%appdata%\.minecraft\logs\latest.log` (`Win + R`, paste the path) |
| Prism Launcher | right-click the instance → *Folder* → `minecraft\logs\latest.log` (or the *Minecraft Log* tab while the instance runs) |
| XMCL | instance folder → `logs\latest.log` |
| Modrinth App | `%appdata%\ModrinthApp\profiles\<profile>\logs\latest.log` |
| Lunar Client | `%userprofile%\.lunarclient\logs\` (newest file) |
| Amethyst / Zalith / Mojo | the profile's game folder → `logs/latest.log`; Pojav-based launchers also write `latestlog.txt` in the launcher folder (`Android/data/<launcher package>/files/`). If the launcher has *Share log*, use it. |

When asking for help on Discord, send the whole file (not a screenshot).

## "Incompatible mods found"
Fabric lists the mod and what is missing. Causes, most common first:
1. **Old Fabric Loader.** The pack needs **0.20.1** (at least 0.19.5 for OneConfig, PolyCompose, VanillaHUD, OverflowAnimations and Fabric Language Kotlin; 0.19.3 for PolySprint and PolyTime). Check the first line of `latest.log`. "Fabric 0.141.7" is **Fabric API**, not the loader. On phones, create the profile picking loader 0.20.1 by hand.
2. **Mixed folders.** The **Lunar** zip outside Lunar has no Fabric API (Lunar provides it): BetterDrop, Command Hotkeys, Dropstack, FastRecraft, HitDelayFix and YACL report `fabric-api` missing. Outside Lunar, use the PC (or Pojav) zip.
3. **Duplicate mod** ("Duplicate mods" / two files with the same id): a jar from the previous pack is left over. Delete the old `PORT-*-1.0.0.jar`, `fast-collect-1.0.0*.jar` and `old-inventory-mod-1.0.0.jar`; the new pack ships `PORT-*-1.1.0.jar`, `fast-collect-1.0.0+soupmc.jar` (or `+pojav`) and `old-inventory-1.0.0+soupmc.jar`. Do not copy the PC `fast-collect` together with the Pojav one.
4. **Leftovers from 1.8.9 or another pack** (OptiFine, Patcher, mods for another Minecraft version). Keep in `mods` only what came in the zip.
5. **Old Java.** 26.3 needs Java 25. With Java 17 the game does not even reach the Fabric screen.

On phones, if Sodium shows "**PojavLauncher is not supported**": **Podium** is missing (it is in the Pojav zip). Without Podium, remove Sodium.

## Resource pack error ("Resource reload failed" / `failed_reload`)
The game falls back to default textures and shows the reload failure notice.
1. Join the server **with only the server pack**: in *Options → Resource Packs*, remove the other packs and join again.
2. Delete the server pack cache and join again: the `downloads` folder inside the game folder (`.minecraft\downloads`).
3. **Shaders:** turn the Iris shader off and test. The SoupMC pack uses core shaders and does not need a shaderpack.
4. **Phones:** use the **Freedreno** or **Zink** renderer (or MobileGlues). Packs with giant textures (6144x4096 sky, huge animations, 4096x4096 glint) exceed the texture limit of many phone GPUs. Test without your local pack.
5. In `latest.log`, look for `Failed to load`, `Caught error loading resourcepacks` or `Unable to fit`: the line names the pack and the file that broke.

## Low FPS
- Make sure Sodium is active: press `F3`; the right side shows "Sodium Renderer".
- Turn the Iris shader off if you use one.
- PC with a dedicated graphics card: in Windows, *Settings → System → Display → Graphics*, set the launcher's `javaw.exe` to **High performance**.
- Laptop: keep it plugged in and on the *Best performance* power mode.
- The benchmarks (`docs/bench/`) show the pack itself costs little: the Polyfrost mods and the server resource pack stay within measurement noise.

## Blank Polyfrost settings screen (phones)
Known issue on Pojav and its successors: the OneConfig screen (Right Shift) may open empty. The mods keep working with their default settings.
