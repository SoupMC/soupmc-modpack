# SoupMC: client mod pack

[Português](README.md) · [Español](README.es.md) · **English**

The HG mods from **1.8.9** on Minecraft **1.21.11**, ready to play on **SoupMC** (`soupmc.com`). Three variants:
**PC**, **mobile** (Android and iPhone) and **Lunar Client**.

This repository is only for the **downloads** ([Releases](https://github.com/SoupMC/soupmc-modpack/releases) tab) and
the install instructions.

## Download

The links below always download the newest version.

| Variant | File | For |
|---|---|---|
| :desktop: PC | [SoupMC-PC.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) | Modrinth App, Prism, ATLauncher, GDLauncher, XMCL, HMCL, Feather/Dawn (**easiest**) |
| :desktop: PC | [SoupMC-PC-curseforge.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip) | CurseForge app (also Prism, ATLauncher, XMCL, HMCL) |
| :desktop: PC | [SoupMC-PC-multimc.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-multimc.zip) | MultiMC (also Prism, ATLauncher, XMCL, HMCL) |
| :desktop: PC | [SoupMC-PC.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip) | `mods` folder to copy by hand: official launcher, SKLauncher, TLauncher |
| :iphone: Android | [SoupMC-Pojav.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack) | Zalith Launcher 2, FCL, Mojo, Amethyst |
| :iphone: Android | [SoupMC-Pojav-curseforge.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-curseforge.zip) | if your launcher won't open the `.mrpack` |
| :iphone: Android | [SoupMC-Pojav-multimc.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-multimc.zip) | launchers that import MultiMC instances (FCL) |
| :apple: iPhone / iPad | [SoupMC-Pojav.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip) | Amethyst iOS (manual), also has the touch controls |
| :new_moon: Lunar Client | [SoupMC-Lunar.zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Lunar.zip) | Lunar Client 1.21.11 (only what Lunar doesn't have) |

> Don't mix PC, mobile and Lunar files. Each one is for one place.
>
> SHA-256 hashes: [SHA256SUMS.txt](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SHA256SUMS.txt). Older versions: [Releases](https://github.com/SoupMC/soupmc-modpack/releases).

### Minecraft 1.8.9 and 1.7.10 (PC, Forge)

One pack for each version, with Forge, Java 8, the same HG/PvP mods, voice chat and automatic updates. The PvP textures for these versions come in a later update.

| Version | Files | Guides |
|---|---|---|
| **1.8.9** | [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9-curseforge.zip) · [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9-multimc.zip) · [`mods` folder .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.8.9.zip) | [install](guides/pc-1.8.en.md) · [keys and commands](guides/mods-1.8.en.md) · [problems](guides/troubleshooting-1.8.en.md) |
| **1.7.10** | [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10.mrpack) · [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10-curseforge.zip) · [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10-multimc.zip) · [`mods` folder .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-MC1.7.10.zip) | [install](guides/pc-1.7.en.md) · [keys and commands](guides/mods-1.7.en.md) · [problems](guides/troubleshooting-1.7.en.md) |

## Requirements

- Minecraft **1.21.11** with **Fabric Loader 0.20.1** or newer (old loader = **"Incompatible mods"** screen)
- **Java 21** (modern launchers download it on their own)
- RAM for the game: **4 GB** on PC, **3 GB** on mobile (4 GB if the phone has 8 GB or more)

## What's in the pack

| Group | Mods | PC | Mobile | Lunar |
|---|---|---|---|---|
| HG/PvP (1.8.9 ports) | HitDelayFix, BetterDrop, Dropstack, FastChat, FastRecraft, Command Hotkeys, Hide Item Name | yes | yes | yes |
| HUD and visuals (1.8.9 ports) | Perspective, CPS Display, DJTastyMod (FPS and coordinates), ArmorStatusHUD, StatusEffectHUD, Sidebar Mod (Lunar-style scoreboard), Block Overlay, Waypoints, Nick Hider, Full Bright | yes | yes | Lunar has it |
| Inventory | Old Inventory, Fast Collect (touch-adapted on mobile) | yes | yes | yes |
| Polyfrost | OneConfig, VanillaHUD, PolySprint, PolyTime, OverflowAnimations | yes | yes | Lunar has it |
| Performance | Sodium, Lithium, FerriteCore, Entity Culling, ImmediatelyFast (PC only) | yes | yes | Lunar has it |
| Other | Fabric API, Mod Menu, YetAnotherConfigLib, Skyboxify, Organize, Podium (mobile only) | yes | yes | some |
| Optional | Iris (shaders, PC only) and Dynamic FPS | disabled | Dynamic FPS disabled | - |

It also adds **SoupMC to the server list** and the **Lunar-style scoreboard** preconfigured.

### Textures

The pack downloads **15 PvP texture packs** by itself the first time you open the game (about 130 MB, in the background), optimized without changing the look: no authoring junk, no duplicated sky and no giant textures that choke weak GPUs and phones. To use one: **Options → Resource Packs**, move it to the right and click **Done**. The SoupMC server pack loads on top.

To download them on their own: [all of them](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Texturas.zip) or one by one: [Defaultzada](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/defaultzada.zip) · [Lovers Rock](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/lovers-rock.zip) · [Fault](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/fault.zip) · [v1tor 2025](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/v1tor-2025.zip) · [1x3](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/1x3.zip) · [2face](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/2face.zip) · [CopaMush](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/copamush.zip) · [ZRP 2.0](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/zrp-2.zip) · [Zepphyre Revamp](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/zepphyre-revamp.zip) · [Default Yukirito](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/default-yukirito.zip) · [fwck rose](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/fwck-rose.zip) · [grillz](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/grillz.zip) · [qq blue win](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/qq-blue-win.zip) · [sorrows](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/sorrows.zip) · [zph](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/zph.zip). Put the `.zip` (not extracted) in **Options → Resource Packs → Open Pack Folder**.

### Main keys

| Key | What it does |
|---|---|
| **F** | Perspective (turns only the camera in 3rd person) |
| **Z** | drops the whole stack in hand (Dropstack) |
| **P** | CPS Display config |
| **;** / **`** | create waypoint / open waypoints |
| **Y** | Full Bright |
| **Right Shift** | Polyfrost menu (OneConfig) |

The first time the game opens, Perspective takes **F** from "swap item with offhand" and CPS Display takes **P** from
"Social Interactions" (like 1.8.9). To get those back, bind another key in *Options → Controls*.
Commands for each mod: `README-mods.md` inside the zip.

## Which file to use

| Where you play | File | Section |
|---|---|---|
| Modrinth App | `SoupMC-PC.mrpack` | [Modrinth App](#modrinth-app-easiest) |
| Prism Launcher / MultiMC | `SoupMC-PC.mrpack` or `SoupMC-PC-multimc.zip` | [Prism / MultiMC](#prism-launcher--multimc) |
| CurseForge | `SoupMC-PC-curseforge.zip` | [CurseForge](#curseforge-app) |
| XMCL | any of the three PC files | [XMCL](#x-minecraft-launcher-xmcl) |
| ATLauncher / GDLauncher | `SoupMC-PC.mrpack` | [ATLauncher / GDLauncher](#atlauncher--gdlauncher) |
| HMCL | `SoupMC-PC.mrpack` | [HMCL](#hmcl) |
| SKLauncher / TLauncher | `SoupMC-PC.zip` (manual) | [SKLauncher / TLauncher](#sklauncher--tlauncher-manual) |
| Official Mojang launcher | Fabric Installer + `SoupMC-PC.zip` | [Official launcher](#official-launcher--fabric-installer) |
| Lunar Client | `SoupMC-Lunar.zip` | [Lunar Client](#lunar-client) |
| Feather (now Dawn) | `SoupMC-PC.mrpack` | [Feather](#feather-now-dawn) |
| Badlion | doesn't accept Fabric mods, use another launcher | [Badlion](#badlion) |
| Android: Zalith Launcher 2 (recommended), Amethyst, Mojo, FCL | `SoupMC-Pojav.mrpack` | [Android](#android) |
| PojavLauncher | discontinued, doesn't run 1.21.11 | [PojavLauncher](#pojavlauncher) |
| iPhone / iPad (Amethyst iOS) | `SoupMC-Pojav.zip` (manual) | [iPhone / iPad](#iphone--ipad-amethyst-ios) |

## PC
### Modrinth App (easiest)
File: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. Download and install the [Modrinth App](https://modrinth.com/app).
2. Click **+** (create instance) and pick **import from file**.
3. Select the `.mrpack`. The app installs Minecraft 1.21.11, Fabric 0.20.1, Java and every mod by itself.
4. Click **Play**. SoupMC is already in the server list.

> To use Iris or Dynamic FPS, turn them on in the instance's mods tab.

### Prism Launcher / MultiMC
File: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) or [MultiMC .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-multimc.zip)
1. Click **Add Instance** → **Import**.
2. Pick the file and click **OK**.
3. With the `.mrpack`, Prism asks which **optional mods** you want (Iris, Dynamic FPS). Tick them or leave them off.
4. An **"Easy There!"** warning shows up because the HG mods aren't on Modrinth. Tick **"I trust this modpack"** and click **OK**.
5. Select the instance and click **Launch**.

> MultiMC: use the MultiMC `.zip` (it can't open the CurseForge `.zip`) and install Java 21 first. Prism downloads Java by itself.

### CurseForge (app)
File: [SoupMC-PC CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip)
1. In the app, open **Minecraft** and click **Create Custom Profile**.
2. Click **Import** (top of the window) and pick the `.zip`. **Don't unzip it.**
3. Wait for the install and click **Play**.

> If the import fails (the app may not list Fabric 0.20.1 yet), use the Modrinth App or Prism with the `.mrpack`.

### X Minecraft Launcher (XMCL)
File: any of the three PC files. The simplest is the [.mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack).
1. **Drag the file** onto the XMCL window (or use import modpack).
2. Confirm the new instance and wait for the downloads.
3. Click **Play**.

### ATLauncher / GDLauncher
File: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. **ATLauncher:** **Instances** tab → **Import** → **Browse** → pick the `.mrpack` → **Install**.
2. **GDLauncher:** **+** (new instance) → import file tab → pick the `.mrpack`.
3. Wait for the install and play.

> In ATLauncher the file must end in `.mrpack`. If your browser renamed it, fix the name. The MultiMC `.zip` works there too.

### HMCL
File: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack) (or the [CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC-curseforge.zip))
1. On the home screen, open **Install modpack** (you can also drag the file onto the window).
2. Pick **local file** and select the `.mrpack`.
3. Confirm the name and wait. HMCL installs Fabric and Java 21 by itself.

### SKLauncher / TLauncher (manual)
File: [SoupMC-PC mods folder .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
1. Create a **Fabric** installation for **1.21.11** with loader **0.20.1** or newer.
2. Open that installation's `mods` folder (usually `%appdata%\.minecraft\mods`).
3. **Delete old mods** and copy **everything** from the zip's `mods/` into it.
4. Start the Fabric installation you created.

> :warning: Several antivirus tools flag TLauncher as adware. If you can, use Prism or SKLauncher instead.

### Official launcher + Fabric Installer
File: [SoupMC-PC mods folder .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.zip)
1. Close the launcher and run the [Fabric Installer](https://fabricmc.net/use/installer/).
2. Pick **1.21.11**, loader **0.20.1** and keep **Create profile** ticked. Click **Install**.
3. Press `Win + R`, type `%appdata%\.minecraft` and open the `mods` folder (create it if missing). **Delete old mods.**
4. Copy **everything** from the zip's `mods/` into it.
5. Optional: copy `extras/servers.dat` into `.minecraft` (only if your list is empty) and `extras/scoreboard-igual-lunar/SidebarMod.config` into `.minecraft\config`.
6. In the launcher, pick the **fabric-loader-1.21.11** profile and play.

> Mac: `~/Library/Application Support/minecraft/mods` · Linux: `~/.minecraft/mods`

### Lunar Client
File: [SoupMC-Lunar .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Lunar.zip)
Lunar already has Fabric API, performance mods and many HUDs. This zip only brings what it's missing.
1. Unzip the file.
2. In Lunar, pick version **1.21.11**, click the gear :gear: and switch the loader to **Fabric**.
3. Open the **Mods** tab and **drag the `.jar` files** from the zip into it.
4. Play as usual.

> **Don't** use the PC `.mrpack` in Lunar and **don't** add another Fabric API. If Lunar shows an error, remove the last mod you added.

### Feather (now Dawn)
File: [SoupMC-PC .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-PC.mrpack)
1. Feather is turning into **Dawn**. Update the app.
2. Drag the `.mrpack` onto the window or use **Profiles → Import**.
3. Pick the new profile and play.

### Badlion
Badlion doesn't accept your own Fabric mods. Use the Modrinth App or Prism.

## Android

#### First, for every launcher:

- **Import the file from inside the launcher.** Since Android 11, file managers (Files by Google included) can't open `Android/data`, so copying mods by hand is hard.
- **Renderer:** **Freedreno/Turnip** (Snapdragon/Adreno phones) or **Zink** (Kopper Zink on Mali). Both were tested and work. **MobileGlues** and **LTW** also run 1.21.11. **Don't use GL4ES / Holy GL4ES** (only up to 1.21.4, black screen or crash).
- **Memory:** 3 GB for the game (4 GB if the phone has 8 GB or more). Leave at least 2 GB for Android.
- **Java 21** (the launcher picks it for 1.21.11).
- Need the game folder? Use the launcher's folder/files button, the system **Files** app (the launcher shows up in the side menu), or **MT Manager**.

### Zalith Launcher 2 (recommended)
File: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Download the `.mrpack` on your phone.
2. In Zalith, go to **Download** → **Modpack** → **Import Modpack** and pick the file. Or tap the `.mrpack` in your file manager → **Open with** → Zalith Launcher 2.
3. Accept the compatibility notice and wait for the install.
4. In **Settings → Renderer**, pick Freedreno/Turnip, Zink or MobileGlues.
5. Set the memory and play.

### Amethyst
File: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Tap **Create new profile** → **Create modpack profile** → **Import Zip or mrpack**.
2. Pick the `.mrpack` and wait.
3. Renderer: Zink, Kopper Zink or MobileGlues (never Holy GL4ES).
4. :warning: On launch you may see **"Sodium detected!"**. **Don't tap "Delete Sodium and Launch".** Close the warning, turn on **"Run sodium forcefully"** in the launcher settings (it asks you to solve a small sum) and launch again.

> The mobile pack already includes Podium, which makes Sodium accept Pojav-based launchers.

### Mojo Launcher (the "MJ Launcher")
File: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)

> Only get it from the Play Store or the official site `mojolauncher.io`. Other sites with a similar name are not official.

1. Tap **Create new instance** → **Import local modpack**.
2. Pick the `.mrpack` and wait for the install.
3. Renderer: **LTW**. On Mojo, Sodium only runs with LTW. If your phone doesn't support LTW, try Freedreno or Zink.
4. Set the memory and play.

### Fold Craft Launcher (FCL)
File: [SoupMC-Pojav .mrpack](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.mrpack)
1. Go to **Download** → **Modpack** → import local modpack, or open the `.mrpack` from your file manager with FCL.
2. Wait for the install and pick the renderer (Zink or MobileGlues).
3. Play.

> If your launcher won't open the `.mrpack`, try the [mobile CurseForge .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav-curseforge.zip).

### PojavLauncher
PojavLauncher was **discontinued** and can't run 1.21.11. Install **Zalith Launcher 2**, **Amethyst** or **Mojo** and follow its section.

### Touch controls (optional)
The mobile zip ([mods folder .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)) includes `extras/controles-HG-PvP.json`: the default layout plus 6 buttons (`Q`, `Z`, `F`, `P`, `;` and `` ` ``: drop, drop stack, Perspective, CPS, create waypoint and open waypoints).
1. Copy the file into the launcher's `controlmap` folder.
2. Pick the layout in the launcher's control editor.

## iPhone / iPad (Amethyst iOS)
File: [SoupMC-Pojav mods folder .zip](https://github.com/SoupMC/soupmc-modpack/releases/latest/download/SoupMC-Pojav.zip)

> Amethyst iOS can't import a `.mrpack` file yet. This is a manual install.

**Before you start:** Amethyst must be installed with **TrollStore** (best option) or **SideStore/AltStore**, with **JIT enabled** (on iOS 17.4+ use **StikDebug**: open it and tap *Connect by App* → Amethyst). Without JIT the game won't start. iOS 26 is still experimental.
1. In Amethyst, create a **Fabric** profile for **1.21.11** with loader **0.20.1**.
2. Launch the profile once and close it (so the folders get created).
3. In the **Files** app, unzip the file and copy everything from `mods/` into **On My iPhone → Amethyst → … → mods** for that profile.
4. Renderer: **ANGLE** or **MobileGlues**.
5. Use the lowest memory that starts without the app closing, and play.

## Something went wrong?

#### "Incompatible mods found"

Your Fabric Loader is too old. The pack needs **0.20.1 or newer**.
- **Prism / MultiMC:** instance → **Edit** → **Version** → select Fabric Loader → **Change version** → 0.20.1.
- **Official launcher:** run the Fabric Installer again with loader 0.20.1 and use the new profile.
- **Mobile:** import the `.mrpack` again (it already asks for 0.20.1). If you made the profile by hand, pick the loader manually.
- It also shows up if you **mixed** PC, mobile or Lunar files, or left old 1.8.9 mods in the folder. Delete the `mods` folder and copy again.

#### Game closes on launch / black screen on mobile

1. Switch the renderer (Freedreno or Zink first). GL4ES won't work.
2. Lower the memory if the phone is low on RAM, or raise it if you have spare.
3. On Amethyst, see the Sodium warning in its section.

#### The server resource pack doesn't load

- In the server list, select SoupMC → **Edit** → **Server Resource Packs: Enabled**. Join again and accept the download.
- On phones, very heavy packs go over the GPU limit. Test with no other resource packs on and render distance 6 to 8.

**Blank Polyfrost settings screen (Right Shift)** on mobile: the mods work, only that screen fails on some devices.

### Where is `latest.log`
Send this file when you ask for help.
- **Official launcher / TLauncher / SKLauncher:** `%appdata%\.minecraft\logs\latest.log`
- **Prism / MultiMC:** instance → **Folder** → `minecraft\logs` (or `.minecraft\logs`). Prism also has the **Minecraft Log** tab with an **Upload** button.
- **Modrinth App:** instance → **Logs** tab.
- **CurseForge:** profile → **⋯** → **Open Folder** → `logs`.
- **XMCL / ATLauncher / GDLauncher / HMCL:** open the instance folder → `logs` (in HMCL, *Browse* → game folder).
- **Lunar:** the `.lunarclient\logs` folder inside your user folder.
- **Zalith 2:** on the error screen, **Share Logs**. The file is at `.minecraft/versions/<name>/logs/latest.log`.
- **FCL:** `/sdcard/FCL/log/latest_game.log`.
- **Amethyst / Mojo:** **Share log file** button on the main menu.
- **Amethyst iOS:** **Files** app → **On My iPhone** → **Amethyst**, profile folder → `logs`.

### Getting help
Open a ticket on the SoupMC Discord with:
1. Your launcher and whether it's **PC, Android or iPhone** (and the phone model).
2. Which file from the pack you used.
3. A screenshot of the error.
4. The **`latest.log`** (the file, not a screenshot).

> Don't paste the log in pieces in chat. Attach the file to the ticket.


## Verify the download

Each release includes `SHA256SUMS.txt`. On Windows: `certutil -hashfile SoupMC-PC.mrpack SHA256`. On Linux/Mac:
`sha256sum -c SHA256SUMS.txt --ignore-missing`.

## Credits

The pack is distributed with the **authorization of the mod authors**.

- **Daarkey**: ports of the 1.8.9 HG/PvP mods to 1.21.11, Full Bright, Hide Item Name, touch controls and the mobile
  adaptation of Fast Collect.
- Authors of the original 1.8.9 mods: Ghast (HitDelayFix), powns (BetterDrop, Block Overlay credits), periodic
  (Dropstack), cinque (FastChat, Waypoints), Fyu (Waypoints, DJTastyMod), Stenox (FastRecraft), canelex (Perspective Mod),
  Dams4K (CPS Display), The_BloodHound and OFP (DJTastyMod), bspkrs (ArmorStatusHUD, StatusEffectHUD), revamp (Sidebar
  Mod), Aycy (Block Overlay), dgb (Command Hotkeys), Sk1er LLC (Nick Hider).
- **vaapey**: Old Inventory and Fast Collect.
- **Polyfrost**: OneConfig, PolyCompose, VanillaHUD, PolySprint, PolyTime, OverflowAnimations.
- **CaffeineMC**: Sodium and Lithium. **tr7zw**: Entity Culling. **IrisShaders**: Iris. **RaphiMC**: ImmediatelyFast.
  **malte0811**: FerriteCore. **juliand665**: Dynamic FPS. **isXander**: YetAnotherConfigLib. **TerraformersMC**: Mod
  Menu. **FabricMC**: Fabric API and Fabric Language Kotlin. And the authors of Skyboxify, Organize and Podium.

Third-party mods remain under their authors' licences. Minecraft is a trademark of Mojang/Microsoft. SoupMC is not
affiliated with Mojang.
