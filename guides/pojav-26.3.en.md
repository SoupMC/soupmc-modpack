# SoupMC: phone install (Pojav successors)

The **original PojavLauncher is discontinued** and does not run 26.3. Use one of its successors:
- **Android:** **Zalith Launcher 2**, **Fold Craft Launcher (FCL)** or **Mojo Launcher** (they accept offline/non-premium accounts). **Amethyst** only works with a Microsoft account that owns Minecraft Java.
- **iPhone/iPad:** **Amethyst-iOS**. We have not confirmed yet that it runs 26.3. If it does not open, use the recommended pack, the other version.

Requirements (for all of them):
- **Minecraft 26.3 with Fabric Loader 0.20.1 or newer.** With an older loader (0.16, 0.17, 0.18...) the game shows **"Incompatible mods found"**: OneConfig, PolyCompose, VanillaHUD, OverflowAnimations and Fabric Language Kotlin need **0.19.5 or newer**. Many launchers offer an old Fabric by default: pick the loader version by hand.
- **Java 25** (the launcher picks it for 26.3; if asked, use runtime 25).
- **Renderer:** in Zalith and FCL pick **MobileGlues** (Krypton Wrapper, their default, does not run 26.3). In Mojo, open the instance pencil > Renderer and pick **LTW** or **Zink** (GL4ES, the default, does not run it either). If the screen goes black or the game closes on start, change the renderer before touching the mods.
- Launchers start at about 1 GB of RAM: raise it by hand to **at least 2 GB** (3 GB on phones with 6 GB or more, 4 GB with 8 GB or more).

There are two phone files. Use **one** of them:
- `SoupMC-MC26.3-Pojav.mrpack`: if your launcher imports Modrinth modpacks (`.mrpack`), it creates the instance with Minecraft 26.3, Fabric Loader 0.20.1 and every mod.
- `SoupMC-MC26.3-Pojav.zip`: a `mods` folder to copy by hand (works in any launcher).

## Option A: import the .mrpack
1. Import the `.mrpack`:
   - **Zalith:** Download (top bar) > Modpack > Import Modpack.
   - **FCL:** Download (cloud) > Modpack > Install a Modpack > Import from local file.
   - **Mojo:** arrow next to the profile > Create new instance > Create modpack instance > Import local modpack.
   - Dynamic FPS (optional) comes turned on. Turn it off in the instance's mod list if you do not want it.
2. Check the new instance: version **26.3**, **Fabric 0.20.1**.
3. If your launcher does not accept `.mrpack`, use Option B.

## Option B: copy the mods folder
1. Create a **Fabric 26.3** profile choosing **Fabric Loader 0.20.1** (or newer).
2. Open the profile's game folder (Zalith has a file manager / game folder button). With version isolation on (the default), the `mods` folder is **inside the instance folder**, not the root `.minecraft`: Zalith `Android/data/com.movtery.zalithlauncher.v2/files/.minecraft/versions/<instance>/`, FCL `FCL/.minecraft/versions/<instance>/`, Mojo `Android/data/git.artdeell.mjlaunch/files/instances/<instance>/`.
3. In the `mods` folder, **delete old mods** (1.8.9 mods, the `PORT-*-1.0.0.jar` from the previous pack and `fast-collect-1.0.0-pojav.jar` / `old-inventory-mod-1.0.0.jar`).
4. Copy **everything** from the zip's `mods/` into the profile's `mods` folder. Do not mix it with files from the PC or Lunar zip.
5. Server list: copy `extras/servers.dat` into the profile's `.minecraft` folder **only if your list is empty**.
6. Optional: `opcional/dynamic-fps-*.jar` goes into `mods/` if you want to save battery while the game is in the background. `extras/scoreboard-igual-lunar/SidebarMod.config` goes into `config/` (scoreboard like Lunar's).

## Touch controls
Works only in **Mojo** (and Amethyst): copy `extras/controles-HG-PvP.json` to `Android/data/git.artdeell.mjlaunch/files/controlmap/`, then in *Custom controls* tap the cog > *Load*. Zalith and FCL use a different format and do not accept this file. It is the default layout plus 6 buttons: **Q, Z, F, P, ; and `** (drop, drop stack, Perspective, CPS, create waypoint and open waypoints).

## Differences from the PC pack
- **No Iris (shaders):** it freezes or turns the sky white on phones.
- **No ImmediatelyFast:** it is only a performance mod and can break with MobileGlues.
- **Podium included:** without it, **Sodium closes the game on purpose** when it detects a Pojav-based launcher ("PojavLauncher is not supported"). Podium only turns that check off. If you remove Sodium, remove Podium too.
- **Fast Collect tuned for touch:** a double tap accepts up to 300 ms between taps, and in Minecraft's *Touchscreen Mode* a double tap on an item gathers every matching item in that slot.
- The OneConfig settings screen (VanillaHUD, PolySprint, PolyTime, OverflowAnimations; Right Shift key) **may open blank** on some phones. The mods work; only that screen fails.

## Performance on phones
- Start with render distance 6 to 8 and simulation distance 5.
- PvP resource packs with huge textures (6144x4096 sky, animations with hundreds of frames) exceed the texture limit of many phone GPUs. If the game freezes while loading a pack, test without it.
- If something does not start, remove **Sodium + Podium** first and try again; then check `latest.log` (`README-troubleshooting.md`).

## Textures

The pack downloads the optimized **PvP textures** by itself the first time you open the game (about 130 MB, in the background), and new ones as they come out. To use them, open **Options → Resource Packs**. If you delete one, it is downloaded again. To turn this off, set `"textures": false` in `config/soupmc-updater/config.json`.

To use one: **Options → Resource Packs**, move the pack you want to the right and click **Done**. The SoupMC server pack loads on top of it. Each texture pack can also be downloaded on its own in the Discord textures channel.
