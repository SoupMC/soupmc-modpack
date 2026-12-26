# SoupMC: instalação no Lunar Client

O Lunar já tem, nativos, a Fabric API, o desempenho (Sodium etc.) e os HUDs. Por isso o pacote do Lunar traz **só o que o Lunar não tem**.

## Instalar
1. No Lunar, selecione a versão **26.3** (Fabric).
2. Clique na engrenagem (canto inferior direito) e abra a aba **Mods**.
3. Arraste para essa aba **todos os .jar** da pasta `mods/` do zip.
4. Se o Lunar recusar algum mod, ele mostra uma tela com o motivo. Anote e veja `LEIA-ME-problemas.md`.

O que vem no zip: BetterDrop, Command Hotkeys, Dropstack (tecla Z), FastChat, FastRecraft, Hide Item Name, HitDelayFix, Old Inventory, Fast Collect, Craft Predict, Smooth Packs, Skyboxify e a biblioteca YACL (que o Skyboxify exige).

## Use os mods nativos do Lunar no lugar de
| Mod do pacote do PC | Nativo do Lunar |
|---|---|
| Perspective Mod | Freelook |
| CPS Display | CPS |
| DJTastyMod (coordenadas e FPS) | Coordinates e FPS |
| ArmorStatusHUD | Armor Status |
| StatusEffectHUD | Potion Effects |
| Block Overlay | Block Outline |
| Sidebar Mod | Scoreboard |
| Waypoints | Waypoints |
| Nick Hider | Nick Hider (funciona em qualquer servidor; o port só troca nomes no Hypixel) |
| Full Bright | não vem no zip do Lunar (mexe na luz do renderizador e não foi testado dentro do Lunar) |
| OverflowAnimations, PolySprint, PolyTime | animações antigas, Toggle Sprint e Time Changer do Lunar |

**Não copie os arquivos do pacote do PC para o Lunar** (Sodium, Polyfrost etc. brigam com o que o Lunar já tem), e não use o zip do Lunar fora do Lunar: sem a Fabric API do Lunar ele dá "mods incompatíveis".

## Texturas

O pacote baixa sozinho as **texturas de PvP** já otimizadas na primeira vez que você abre o jogo (uns 130 MB, em segundo plano), e as novas que saírem depois. Para usar, abra **Opções → Pacotes de recursos**. Se apagar uma, ela é baixada de novo. Para desligar, coloque `"textures": false` em `config/soupmc-updater/config.json`.

Para usar: **Opções → Pacotes de recursos**, passe a textura que quiser para a direita e clique em **Concluído**. A textura do servidor do SoupMC carrega por cima dela. Cada textura também pode ser baixada separada no canal de texturas do Discord.
