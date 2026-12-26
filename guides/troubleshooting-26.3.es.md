# SoupMC: problemas comunes

## Dónde está el `latest.log`
Casi todo problema se resuelve leyendo el principio y el final del `latest.log`. La 1.ª línea dice la versión del loader:
`Loading Minecraft 26.3 with Fabric Loader 0.20.1`.

| Launcher | Archivo |
|---|---|
| Launcher oficial | `%appdata%\.minecraft\logs\latest.log` (`Win + R`, pega la ruta) |
| Prism Launcher | clic derecho en la instancia → *Carpeta* → `minecraft\logs\latest.log` (o la pestaña *Registro de Minecraft* con la instancia abierta) |
| XMCL | carpeta de la instancia → `logs\latest.log` |
| Modrinth App | `%appdata%\ModrinthApp\profiles\<perfil>\logs\latest.log` |
| Lunar Client | `%userprofile%\.lunarclient\logs\` (archivo más reciente) |
| Amethyst / Zalith / Mojo | carpeta del juego del perfil → `logs/latest.log`; los derivados de Pojav también guardan `latestlog.txt` en la carpeta del launcher (`Android/data/<paquete del launcher>/files/`). Si el launcher tiene *Compartir log*, úsalo. |

Al pedir ayuda en Discord, manda el archivo entero (no una captura).

## "Incompatible mods found" / "Mods incompatibles"
Fabric lista el mod y lo que falta. Causas, de la más común a la menos común:
1. **Fabric Loader viejo.** El paquete necesita **0.20.1** (mínimo 0.19.5 para OneConfig, PolyCompose, VanillaHUD, OverflowAnimations y Fabric Language Kotlin; 0.19.3 para PolySprint y PolyTime). Revisa la 1.ª línea del `latest.log`. "Fabric 0.141.7" es la **Fabric API**, no el loader. En el celular, crea el perfil eligiendo el loader 0.20.1 a mano.
2. **Carpetas mezcladas.** El zip de **Lunar** fuera de Lunar no tiene Fabric API (la pone Lunar): BetterDrop, Command Hotkeys, Dropstack, FastRecraft, HitDelayFix y YACL avisan que falta `fabric-api`. Fuera de Lunar usa el zip de PC (o el de Pojav).
3. **Mod duplicado** ("Duplicate mods" / dos archivos con el mismo id): quedó un jar del paquete anterior. Borra los viejos `PORT-*-1.0.0.jar`, `fast-collect-1.0.0*.jar` y `old-inventory-mod-1.0.0.jar`; el paquete nuevo trae `PORT-*-1.1.0.jar`, `fast-collect-1.0.0+soupmc.jar` (o `+pojav`) y `old-inventory-1.0.0+soupmc.jar`. No copies el `fast-collect` de PC junto con el de Pojav.
4. **Restos de 1.8.9 o de otro paquete** (OptiFine, Patcher, mods de otra versión de Minecraft). Deja en `mods` solo lo que vino en el zip.
5. **Java viejo.** 26.3 necesita Java 25. Con Java 17 el juego ni llega a la pantalla de Fabric.

En el celular, si aparece "**PojavLauncher is not supported**" de Sodium: falta **Podium** (está en el zip de Pojav). Sin Podium, quita Sodium.

## Error del resource pack ("Resource reload failed" / `failed_reload`)
El juego vuelve a las texturas por defecto y muestra el aviso de fallo al recargar.
1. Entra al servidor **solo con el paquete del servidor**: en *Opciones → Paquetes de recursos*, quita los otros packs y vuelve a entrar.
2. Borra la caché del paquete del servidor y vuelve a entrar: carpeta `downloads` dentro de la carpeta del juego (`.minecraft\downloads`).
3. **Shaders:** apaga el shader de Iris y prueba. El paquete de SoupMC usa shaders de núcleo (core shaders) y no necesita shaderpack.
4. **Celular:** usa el renderizador **Freedreno** o **Zink** (o MobileGlues). Los packs con texturas gigantes (cielo 6144x4096, animaciones enormes, brillo 4096x4096) superan el límite de textura de muchas GPU de celular. Prueba sin el pack local.
5. En el `latest.log`, busca `Failed to load`, `Caught error loading resourcepacks` o `Unable to fit`: la línea dice qué pack y qué archivo falló.

## FPS bajos
- Confirma que Sodium está activo: pulsa `F3`; en la esquina derecha aparece "Sodium Renderer".
- Apaga el shader de Iris si lo usas.
- PC con tarjeta de video dedicada: en Windows, *Configuración → Sistema → Pantalla → Gráficos*, pon el `javaw.exe` del launcher en **Alto rendimiento**.
- Portátil: déjalo enchufado y en el modo de energía *Mejor rendimiento*.
- Los benchmarks (`docs/bench/`) muestran que el paquete en sí cuesta poco: los mods de Polyfrost y el paquete de recursos del servidor quedan dentro del ruido de medición.

## Pantalla de configuración de Polyfrost en blanco (celular)
Es un problema conocido en Pojav y derivados: la pantalla de OneConfig (Right Shift) puede abrirse vacía. Los mods siguen funcionando con la configuración por defecto.
