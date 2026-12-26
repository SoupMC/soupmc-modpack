# SoupMC 1.8.9: qué hace cada mod

| Mod | Qué hace | Tecla / comando |
|---|---|---|
| HitDelayFix | Quita el retraso de 10 ticks tras fallar un golpe. No hace clic solo ni aumenta el alcance. **Algunos servidores pueden considerarlo una ventaja: revisa las reglas.** | `/hitdelayfix on/off`, `/hitdelaydebug on/off/reset` |
| BetterDrop | Bloquea ítems contra soltarlos, en la mano y dentro de inventarios | `/lockitem <id>`, `/locktype INVENTORY/HOTKEY/BOTH`, `/toggledropinfo` |
| Dropstack | Suelta el stack entero de la mano (respeta BetterDrop) | **Z** |
| FastChat | Chat sin el fondo negro detrás de las líneas | - |
| FastRecraft | 4 recetas de sopa: cactus, cacao, semillas de calabaza y flores. Decide el servidor | - |
| Perspective Mod | Freelook: gira solo la cámara en 3.ª persona | **F**, `/perspectivemod hold/press` |
| CPS Display | Clics por segundo en pantalla | **P**, `/cpsdisplay`, `/cpsd` |
| DJTastyMod | Caja con XYZ, dirección y FPS | `/djtasty settings/details/position` |
| ArmorStatusHUD | Armadura e ítem en la mano con durabilidad | `/armorstatus` |
| StatusEffectHUD | Lista de efectos con tiempo | `/statuseffect` |
| Sidebar Mod | Marcador (scoreboard) con escala, color y posición | `/sidebarmod` |
| Block Overlay | Contorno y relleno del bloque apuntado | `/blockoverlay` |
| Command Hotkeys | Combinación de teclas que envía un comando | `/cmdhotkeys`, `/commandhotkeys`, `/cmdhk`, `/chk` |
| Waypoints | Puntos en el mundo por servidor y dimensión (solo multijugador) | **;** crea, **`** abre el menú |
| Nick Hider | Cambia nombres por seudónimos | `/nickhider` |
| Full Bright | Todo claro en cuevas y de noche. Empieza activado | **Y**, `/fullbright` |
| Hide Item Name | Oculta el nombre del ítem sobre la hotbar al cambiar de slot | `/itemname` |
| SoupMC Updater | Al abrir el juego revisa si salió una versión nueva del pack, muestra las novedades y pregunta si quieres actualizar. Descarga solo lo que cambió, firmado y verificado, y no toca tus mods. En `config/soupmc-updater/config.json`, `"enabled": false` lo apaga y `"silent": true` actualiza sin preguntar | - |
| Simple Voice Chat (unofficial build) | Chat de voz por proximidad, en servidores que lo tienen. Versión nuestra, no oficial, del mod de henkelmax, hecha para 1.8.9: si algo falla, avisa al SoupMC y no al autor del mod | **V** |

## Mods de terceros (descargados de Modrinth)
El menú de todos se abre con **Shift derecho**. Descargan la biblioteca OneConfig la primera vez.

| Mod | Para qué |
|---|---|
| PolyPatcher | rendimiento y correcciones de 1.8.9 |
| OverflowAnimations | animaciones de 1.7 |
| VanillaHUD | HUD del juego que se puede mover y agrandar |
| PolySprint | correr y agacharse con un toque |

## Lo que quedó fuera, y por qué
- **OptiFine:** su autor no permite que otros lo distribuyan. Si lo quieres, descárgalo del sitio oficial (<https://optifine.net>) y ponlo en `mods`. Todavía no lo probamos junto con el pack.
- **PolyTime:** sin configurarlo deja el juego en mediodía.
- **Inventario antiguo y Fast Collect:** la 1.8.9 ya es así.
