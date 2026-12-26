# SoupMC 1.8.9: PC install (Forge)

You need: **Minecraft Java 1.8.9**, **Forge 11.15.1.2318** and **Java 8** (the launchers below install Java on their own).

There are two files. Use **one** of them:
- `SoupMC-MC1.8.9.mrpack`: ready-made instance (Prism, XMCL, Modrinth App). The easiest way.
- `SoupMC-MC1.8.9.zip`: a `mods` folder to copy by hand (official launcher and non-premium launchers).

**Non-premium (cracked) account?** Prism, XMCL, MultiMC, Modrinth App and ATLauncher only play with an original Microsoft account. With a non-premium account, use **Option B**.

## Option A: Prism Launcher / XMCL / Modrinth App (original account)
1. **Prism Launcher:** *Add Instance* → *Import* → pick the `.mrpack` → OK. In the warning, tick **"I trust this modpack and wish to proceed regardless"** and continue.
   **XMCL:** **+** (*Create Game*) → *Import Modpack* → *Local File* → the `.mrpack` file.
   **Modrinth App:** drag the `.mrpack` onto the window (or *+* → *Import from file*).
2. The launcher downloads Minecraft 1.8.9, Forge and the mods.
3. Start the instance. SoupMC (`soupmc.com`) is already in the server list.

## Option B: official or non-premium launcher
1. Install **Forge 11.15.1.2318** for **1.8.9**: <https://files.minecraftforge.net/net/minecraftforge/forge/index_1.8.9.html> (*Installer*, then *Install client*).
2. **Give 1.8.9 its own game folder.** Otherwise the 1.21.11 and 1.8.9 mods share one `mods` folder and the game does not start. In the launcher: *Installations* → the Forge 1.8.9 profile → *Edit* → *Game directory* → create and pick a folder, for example `%appdata%\.minecraft-soupmc-1.8`.
3. Copy the `mods/` folder of the zip into that folder.
4. Server list: copy `extras/servers.dat` into the same folder. It contains SoupMC. Do this **only if your list is empty** (the file replaces the whole list).
5. Pick the Forge 1.8.9 profile and play.

## The first time
- The game downloads **OneConfig** (about 18 MB), which the Polyfrost mods use. You need internet for that first start.
- **Voice chat:** press **V** inside a server to pick your microphone. It only works on servers that have the voice chat.
- **Keys and commands** for each mod: see `README-mods.md` in the zip (short version: F = Perspective, Z = drop the whole stack, P = CPS Display, `;` creates a waypoint, `` ` `` opens waypoints, Y = Full Bright, V = voice chat, Right Shift = OneConfig menu).
- **Lunar-style scoreboard:** copy `extras/scoreboard-igual-lunar/SidebarMod.config` to the `config` folder of the game. The `.mrpack` already comes that way.

## Updates
The pack updates itself: when a new version is out, the game shows what's new and asks if you want to update. On Windows the swap finishes when you close the game.

## Textures
The SoupMC PvP textures are for 1.21.11 only for now. The 1.8.9 ones come in an update.

## If something goes wrong
See `README-troubleshooting.md` in the zip.
