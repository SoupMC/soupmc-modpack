# SoupMC 1.8.9: o que cada mod faz

| Mod | O que faz | Tecla / comando |
|---|---|---|
| HitDelayFix | Tira o atraso de 10 ticks depois de errar um golpe. Não clica sozinho, não aumenta alcance. **Alguns servidores podem considerar vantagem: confira as regras.** | `/hitdelayfix on/off`, `/hitdelaydebug on/off/reset` |
| BetterDrop | Trava itens contra drop, na mão e dentro de inventários | `/lockitem <id>`, `/locktype INVENTORY/HOTKEY/BOTH`, `/toggledropinfo` |
| Dropstack | Dropa o pack inteiro da mão (respeita o BetterDrop) | **Z** |
| FastChat | Chat sem o fundo preto atrás das linhas | - |
| FastRecraft | 4 receitas de sopa: cacto, cacau, sementes de abóbora e flores. Quem decide é o servidor | - |
| Perspective Mod | Freelook: gira só a câmera em 3ª pessoa | **F**, `/perspectivemod hold/press` |
| CPS Display | Cliques por segundo na tela | **P**, `/cpsdisplay`, `/cpsd` |
| DJTastyMod | Caixa com XYZ, direção e FPS | `/djtasty settings/details/position` |
| ArmorStatusHUD | Armadura e item na mão com durabilidade | `/armorstatus` |
| StatusEffectHUD | Lista de efeitos com tempo | `/statuseffect` |
| Sidebar Mod | Placar (scoreboard) com escala, cor e posição | `/sidebarmod` |
| Block Overlay | Contorno e preenchimento do bloco mirado | `/blockoverlay` |
| Command Hotkeys | Combinação de teclas que manda um comando | `/cmdhotkeys`, `/commandhotkeys`, `/cmdhk`, `/chk` |
| Waypoints | Pontos no mundo por servidor e dimensão (só multiplayer) | **;** cria, **`** abre o menu |
| Nick Hider | Troca nomes por pseudônimos | `/nickhider` |
| Full Bright | Tudo claro em caverna e de noite. Começa ligado | **Y**, `/fullbright` |
| Hide Item Name | Esconde o nome do item em cima da hotbar ao trocar de slot | `/itemname` |
| SoupMC Updater | Ao abrir o jogo confere se saiu versão nova do pacote, mostra as novidades e pergunta se você quer atualizar. Baixa só o que mudou, assinado e conferido, e não mexe nos seus mods. Em `config/soupmc-updater/config.json`, `"enabled": false` desliga e `"silent": true` atualiza sem perguntar | - |
| Simple Voice Chat (unofficial build) | Chat de voz por proximidade, em servidor que tem ele. Versão nossa, não oficial, do mod de henkelmax, feita para a 1.8.9: se der problema, fale com o SoupMC e não com o autor do mod | **V** |

## Mods de terceiros (baixados do Modrinth)
O menu de todos eles abre com **Shift direito**. A biblioteca OneConfig é baixada por eles na primeira abertura.

| Mod | Para quê |
|---|---|
| PolyPatcher | desempenho e correções da 1.8.9 |
| OverflowAnimations | animações da 1.7 |
| VanillaHUD | HUD do jogo móvel e redimensionável |
| PolySprint | correr e agachar com um toque |

## O que ficou de fora, e por quê
- **OptiFine:** o autor não permite que outros distribuam. Se quiser, baixe do site oficial (<https://optifine.net>) e coloque em `mods`. Ainda não testamos ele junto com o pacote.
- **PolyTime:** sem configurar, prende o jogo no meio-dia.
- **Inventário antigo e Fast Collect:** a 1.8.9 já é assim.
