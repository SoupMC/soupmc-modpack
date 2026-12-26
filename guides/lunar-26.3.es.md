# SoupMC: instalación en Lunar Client

Lunar ya trae, nativos, la Fabric API, el rendimiento (Sodium, etc.) y los HUD. Por eso el paquete de Lunar trae **solo lo que Lunar no tiene**.

## Instalar
1. En Lunar, selecciona la versión **26.3** (Fabric).
2. Haz clic en el engranaje (esquina inferior derecha) y abre la pestaña **Mods**.
3. Arrastra a esa pestaña **todos los .jar** de la carpeta `mods/` del zip.
4. Si Lunar rechaza algún mod, muestra una pantalla con el motivo. Anótalo y mira `LEEME-problemas.md`.

Qué trae el zip: BetterDrop, Command Hotkeys, Dropstack (tecla Z), FastChat, FastRecraft, Hide Item Name, HitDelayFix, Old Inventory, Fast Collect, Craft Predict, Smooth Packs, Skyboxify y la biblioteca YACL (que Skyboxify necesita).

## Usa los mods nativos de Lunar en lugar de
| Mod del paquete de PC | Nativo de Lunar |
|---|---|
| Perspective Mod | Freelook |
| CPS Display | CPS |
| DJTastyMod (coordenadas y FPS) | Coordinates y FPS |
| ArmorStatusHUD | Armor Status |
| StatusEffectHUD | Potion Effects |
| Block Overlay | Block Outline |
| Sidebar Mod | Scoreboard |
| Waypoints | Waypoints |
| Nick Hider | Nick Hider (funciona en cualquier servidor; el port solo cambia nombres en Hypixel) |
| Full Bright | no viene en el zip de Lunar (cambia la luz del renderizador y no se probó dentro de Lunar) |
| OverflowAnimations, PolySprint, PolyTime | animaciones antiguas, Toggle Sprint y Time Changer de Lunar |

**No copies los archivos del paquete de PC a Lunar** (Sodium, Polyfrost, etc. chocan con lo que Lunar ya tiene), y no uses el zip de Lunar fuera de Lunar: sin la Fabric API de Lunar da "mods incompatibles".

## Texturas

El paquete descarga solo las **texturas de PvP** ya optimizadas la primera vez que abres el juego (unos 130 MB, en segundo plano), y las nuevas que salgan después. Para usarlas, abre **Opciones → Paquetes de recursos**. Si borras una, se vuelve a descargar. Para desactivarlo, pon `"textures": false` en `config/soupmc-updater/config.json`.

Para usarla: **Opciones → Paquetes de recursos**, pasa la textura que quieras a la derecha y haz clic en **Listo**. La textura del servidor de SoupMC carga encima. Cada textura también se puede descargar por separado en el canal de texturas del Discord.
