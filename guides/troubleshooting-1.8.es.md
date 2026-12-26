# SoupMC 1.8.9: problemas comunes

## Dónde está el log
En la carpeta del juego de la 1.8.9: `logs\latest.log`. Si el juego se cerró solo, mira también `crash-reports`. Al pedir ayuda en Discord, manda el archivo entero (no una captura).

## El juego no abre
1. **Mods de otra versión en la misma carpeta.** La carpeta `mods` de la 1.8.9 solo puede tener los mods del zip de la 1.8.9. Un mod de 1.21.11 (Fabric) ahí dentro impide que el juego abra. Usa una carpeta de juego solo para la 1.8.9 (está en la guía de instalación).
2. **Mod duplicado** ("Duplicate Mods"): quedó un archivo viejo del mismo mod. Deja solo el más nuevo.
3. **Forge viejo.** El pack necesita **11.15.1.2318**.
4. **Java equivocado.** La 1.8.9 necesita **Java 8**. Su Forge no abre con uno más nuevo.
5. **Sin internet la primera vez.** Los mods de Polyfrost descargan OneConfig al abrir por primera vez.

## Chat de voz
- **"Micrófono no disponible":** en Windows, revisa *Configuración → Privacidad → Micrófono* y permite que las aplicaciones de escritorio lo usen. Luego pulsa **V** y elige tu micrófono.
- **Nadie me oye:** el servidor necesita tener el chat de voz. El icono en la esquina de la pantalla muestra si estás conectado.

## No se actualiza
- El pack solo se actualiza solo en la instancia del `.mrpack` o en la carpeta del zip. En Modrinth App y en la app de CurseForge solo avisa.
- En Windows los archivos se cambian **después** de cerrar el juego. Espera unos segundos antes de abrirlo otra vez.

## FPS bajos
- PC con tarjeta gráfica dedicada: en Windows, *Configuración → Sistema → Pantalla → Gráficos*, pon el `javaw.exe` del launcher en **Alto rendimiento**.
- Portátil: déjalo enchufado y en el modo de energía *Máximo rendimiento*.
- Baja la distancia de renderizado en *Opciones → Ajustes de vídeo*.
