# SoupMC: qué hace cada mod

PC = paquete de PC, CEL = paquete de celular (Pojav), LUN = paquete de Lunar.

## Ports de los mods de HG/PvP de 1.8.9 (código en `mods-src/`, autor original de los ports: Daarkey)
| Mod | Qué hace | Tecla / comando | PC | CEL | LUN |
|---|---|---|---|---|---|
| HitDelayFix | Quita el retraso de 10 ticks tras fallar un golpe (en 1.8.9 el clic siguiente ya pegaba). Solo pone en cero el `missTime` del cliente: no hace clic solo ni aumenta el alcance. **Algunos servidores pueden considerarlo una ventaja: revisa las reglas.** | `/hitdelayfix on/off`, `/hitdelaydebug on/off/reset` | sí | sí | sí |
| BetterDrop | Bloquea ítems contra soltarlos (Q y Ctrl+Q dentro y fuera de inventarios) | `/lockitem <id de 1.8.9 o nombre>`, `/locktype INVENTORY/HOTKEY/BOTH`, `/toggledropinfo` | sí | sí | sí |
| Dropstack | Suelta el stack entero de la mano (respeta BetterDrop) | **Z** | sí | sí | sí |
| FastChat | Chat sin el fondo negro detrás de las líneas | - | sí | sí | sí |
| FastRecraft | 4 recetas de sopa sin forma (solo en un jugador o en un servidor que tenga el mod) | - | sí | sí | sí |
| Perspective Mod | Freelook: gira solo la cámara en 3.ª persona | **F** (mantener o pulsar), `/perspectivemod hold/press` | sí | sí | nativo |
| CPS Display | `[izq | der] CPS` en pantalla | **P** abre la configuración, `/cpsdisplay`, `/cpsd` | sí | sí | nativo |
| DJTastyMod | Caja con XYZ, dirección y FPS | `/djtasty settings/details/position` | sí | sí | nativo |
| ArmorStatusHUD | Armadura e ítem en la mano con durabilidad | `/armorstatus config` | sí | sí | nativo |
| StatusEffectHUD | Lista de efectos con tiempo | `/statuseffect config` | sí | sí | nativo |
| Sidebar Mod | Marcador (scoreboard) con escala, color, posición y el modo "Fijo abajo (Lunar)" | `/sidebarmod` | sí | sí | nativo |
| Block Overlay | Contorno/relleno del bloque apuntado (Vanilla, Lado, Entero) | `/blockoverlay` | sí | sí | nativo |
| Command Hotkeys | Combinación de teclas que envía un comando (lee el mismo `CommandHotkeys.json`) | `/cmdhotkeys`, `/commandhotkeys`, `/cmdhk`, `/chk` | sí | sí | sí |
| Waypoints (Fyu) | Puntos en el mundo por servidor y dimensión (solo multijugador) | **;** crea, **`** abre el menú | sí | sí | nativo |
| Nick Hider | Cambia nombres por seudónimos (aprende nombres solo en Hypixel, como el original) | `/nickhider` | sí | sí | nativo |
| Full Bright | Todo claro en cuevas y de noche, como el brillo 100 de 1.8.9. Empieza activado. | **Y**, `/fullbright` | sí | sí | - |
| Hide Item Name | Oculta el nombre del ítem sobre la hotbar al cambiar de slot | `/itemname` | sí | sí | sí |
| Old Inventory (vaapey) | Inventario estilo 1.8: sin libro de recetas, centrado, cursor en el medio | - | sí | sí | sí |
| Fast Collect (vaapey) | Doble clic junta los ítems iguales al instante (1.7). En el celular: doble toque de hasta 300 ms y, en modo táctil, junta en el mismo espacio | - | sí | sí (adaptado) | sí |
| Craft Predict (SoupMC) | El resultado del crafteo (sopa de cacao, cactus, calabaza, flores, hongos y cualquier otro) aparece en cuanto la cuadrícula queda bien, sin esperar al servidor. Aprende los crafteos del servidor en cada sesión (libro de recetas y respuestas del servidor). El servidor sigue mandando: si lo rechaza, el resultado desaparece y el mod no repite el error. No hace clic solo y no manda paquetes de más | `/craftpredict`, `/craftpredict on/off` | sí | sí | sí |
| Smooth Packs (SoupMC) | Cuando el servidor manda su paquete de recursos, el juego sigue visible detrás de un desenfoque suave con una barra fina de carga, en lugar de la pantalla roja. El paquete del servidor queda listo: salir y volver no recarga nada, y al abrir el juego otra vez el del SoupMC (o el del último servidor, si no juegas en el SoupMC) se carga junto con Minecraft. El servidor recibe las mismas respuestas de siempre. En `config/smooth-packs/config.json`, `"overlay": false` devuelve la pantalla roja y `"keepServerPacks": false` apaga el paquete listo | (ninguno) | sí | sí | sí |
| SoupMC Updater (SoupMC) | Al abrir el juego revisa si salió una versión nueva del pack, muestra las novedades y te pregunta si quieres actualizar. Descarga solo lo que cambió (firmado y verificado por hash) y no toca tus mods y texturas propios, tu lista de servidores ni tu marcador. En Windows termina cuando cierras el juego. En Lunar, Modrinth App y la app de CurseForge solo avisa y abre la página de descarga. También descarga solo las texturas de PvP del SoupMC que falten en tu carpeta de paquetes de recursos. En `config/soupmc-updater/config.json`, `"enabled": false` apaga el aviso de versión nueva, `"silent": true` actualiza siempre en silencio, sin preguntar (es lo que activa el botón "Actualizar siempre en silencio", ponlo de nuevo en `false` para apagarlo), y `"textures": false` apaga la descarga de texturas | (ninguno) | sí | sí | solo aviso |

La primera vez que se abre el juego, Perspective quita la **F** de "cambiar ítem de mano" y CPS Display quita la **P** de "Interacciones sociales" (como en 1.8.9). Para recuperar esas funciones, pon otra tecla en *Opciones → Controles*.

## Mods de terceros (descargados de Modrinth, versiones en `packs/lock.json`)
| Mod | Para qué | PC | CEL | LUN |
|---|---|---|---|---|
| Fabric API, Fabric Language Kotlin, Mod Menu, YetAnotherConfigLib | bibliotecas (Mod Menu = botón "Mods") | sí | sí | solo YACL (Lunar trae la Fabric API) |
| OneConfig + PolyCompose | base de Polyfrost (menú: **Right Shift**) | sí | sí | - |
| VanillaHUD | HUD del juego movible y redimensionable | sí | sí | nativo |
| PolySprint | correr/agacharse automático | sí | sí | nativo |
| PolyTime | hora del día solo en el cliente (menú de OneConfig) | sí | sí | nativo |
| OverflowAnimations | animaciones de 1.7/1.8 | sí | sí | nativo |
| Sodium, Lithium, FerriteCore, Entity Culling | rendimiento | sí | sí | nativo |
| ImmediatelyFast | rendimiento del HUD/texto | sí | - | nativo |
| Podium | permite que Sodium funcione en launchers derivados de Pojav | - | sí | - |
| Skyboxify | cielos de texturas en formato OptiFine (`/skyboxify`) | sí | sí | sí |
| Organize | carpetas de resource packs | sí | sí | - |
| Iris | shaders (opcional) | opcional | - | - |
| Dynamic FPS | baja los FPS con el juego minimizado (opcional) | opcional | opcional | - |

## Qué quedó fuera y por qué
- **Powns Coords HUD:** el código del port está en `mods-src/pownscoordshud`, pero no entra en el paquete: era un segundo cuadro de coordenadas en la misma esquina que DJTastyMod (que también muestra los FPS).
- **Simple Voice Chat:** solo funciona si la red tiene el plugin de voz. Queda fuera por defecto. Si la red empieza a usarlo, basta con añadir el jar de Modrinth.
- **In-Game Account Switcher (IAS):** guarda tokens de cuentas Microsoft. No se distribuye; el inicio de sesión queda en el launcher.
- **ModernFix:** no hay build de Fabric para 26.3 en Modrinth (revisado el 19/12/2026).
