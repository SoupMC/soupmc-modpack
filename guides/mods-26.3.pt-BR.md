# SoupMC: o que cada mod faz

PC = pacote do PC, CEL = pacote do celular (Pojav), LUN = pacote do Lunar.

## Ports dos mods de HG/PvP da 1.8.9 (código em `mods-src/`, autor original dos ports: Daarkey)
| Mod | O que faz | Tecla / comando | PC | CEL | LUN |
|---|---|---|---|---|---|
| HitDelayFix | Tira o atraso de 10 ticks depois de errar um golpe (na 1.8.9 o clique seguinte já batia). Só zera o `missTime` do cliente: não clica sozinho, não aumenta alcance. **Alguns servidores podem considerar vantagem: confira as regras.** | `/hitdelayfix on/off`, `/hitdelaydebug on/off/reset` | sim | sim | sim |
| BetterDrop | Trava itens contra drop (Q e Ctrl+Q fora e dentro de inventários) | `/lockitem <id da 1.8.9 ou nome>`, `/locktype INVENTORY/HOTKEY/BOTH`, `/toggledropinfo` | sim | sim | sim |
| Dropstack | Dropa o pack inteiro da mão (respeita o BetterDrop) | **Z** | sim | sim | sim |
| FastChat | Chat sem o fundo preto atrás das linhas | - | sim | sim | sim |
| FastRecraft | 4 receitas de sopa sem forma (só no singleplayer ou em servidor que tenha o mod) | - | sim | sim | sim |
| Perspective Mod | Freelook: gira só a câmera em 3ª pessoa | **F** (segurar ou apertar), `/perspectivemod hold/press` | sim | sim | nativo |
| CPS Display | `[esq | dir] CPS` na tela | **P** abre a config, `/cpsdisplay`, `/cpsd` | sim | sim | nativo |
| DJTastyMod | Caixa com XYZ, direção e FPS | `/djtasty settings/details/position` | sim | sim | nativo |
| ArmorStatusHUD | Armadura e item na mão com durabilidade | `/armorstatus config` | sim | sim | nativo |
| StatusEffectHUD | Lista de efeitos com tempo | `/statuseffect config` | sim | sim | nativo |
| Sidebar Mod | Placar (scoreboard) com escala, cor, posição e o modo "Fixo embaixo (Lunar)" | `/sidebarmod` | sim | sim | nativo |
| Block Overlay | Contorno/preenchimento do bloco mirado (Vanilla, Lado, Inteiro) | `/blockoverlay` | sim | sim | nativo |
| Command Hotkeys | Combinação de teclas que manda um comando (lê o mesmo `CommandHotkeys.json`) | `/cmdhotkeys`, `/commandhotkeys`, `/cmdhk`, `/chk` | sim | sim | sim |
| Waypoints (Fyu) | Pontos no mundo por servidor e dimensão (só multiplayer) | **;** cria, **`** abre o menu | sim | sim | nativo |
| Nick Hider | Troca nomes por pseudônimos (aprende nomes só no Hypixel, como o original) | `/nickhider` | sim | sim | nativo |
| Full Bright | Tudo claro em caverna e de noite, como o brilho 100 da 1.8.9. Começa ligado. | **Y**, `/fullbright` | sim | sim | - |
| Hide Item Name | Esconde o nome do item em cima da hotbar ao trocar de slot | `/itemname` | sim | sim | sim |
| Old Inventory (vaapey) | Inventário estilo 1.8: sem livro de receitas, centralizado, cursor no meio | - | sim | sim | sim |
| Fast Collect (vaapey) | Duplo clique junta os itens iguais na hora (1.7). No celular: toque duplo de até 300 ms e, no modo toque, junta no mesmo espaço | - | sim | sim (adaptado) | sim |
| Craft Predict (SoupMC) | O resultado do craft (sopa de cacau, cacto, abóbora, flores, cogumelos e qualquer outro) aparece na hora em que a grade fica certa, sem esperar o servidor. Aprende os crafts do servidor em cada sessão (livro de receitas e respostas do servidor). O servidor continua mandando: se ele recusar, o resultado some e o mod não repete o erro. Não clica sozinho e não manda pacote a mais | `/craftpredict`, `/craftpredict on/off` | sim | sim | sim |
| Smooth Packs (SoupMC) | Quando o servidor manda o pacote de texturas, o jogo continua aparecendo desfocado com uma barra fina de carregamento, no lugar da tela vermelha. O pacote do servidor fica pronto: sair e voltar não recarrega nada, e ao abrir o jogo de novo o do SoupMC (ou o do último servidor, se você não joga no SoupMC) já carrega junto com o Minecraft. O servidor recebe as mesmas respostas de sempre. Em `config/smooth-packs/config.json`, `"overlay": false` volta a tela vermelha e `"keepServerPacks": false` desliga o pacote pronto | (nenhum) | sim | sim | sim |
| SoupMC Updater (SoupMC) | Ao abrir o jogo confere se saiu versão nova do pacote, mostra as novidades e pergunta se você quer atualizar. Baixa só o que mudou (assinado e conferido por hash), não mexe nos seus mods e texturas próprios nem na lista de servidores e no placar. No Windows termina quando você fecha o jogo. No Lunar, no Modrinth App e no app da CurseForge só avisa e abre a página de download. Também baixa sozinho as texturas de PvP do SoupMC que faltarem na pasta de texturas. Em `config/soupmc-updater/config.json`, `"enabled": false` desliga o aviso de versão nova, `"silent": true` atualiza sempre em silêncio, sem perguntar (é o que o botão "Atualizar sempre em silêncio" liga, volte para `false` para desligar), e `"textures": false` desliga o download das texturas | (nenhum) | sim | sim | só aviso |

Na primeira vez que o jogo abre, o Perspective tira o **F** de "trocar item de mão" e o CPS Display tira o **P** de "Interações sociais" (como na 1.8.9). Para ter essas funções de volta, ponha outra tecla em *Opções → Controles*.

## Mods de terceiros (baixados do Modrinth, versões em `packs/lock.json`)
| Mod | Para quê | PC | CEL | LUN |
|---|---|---|---|---|
| Fabric API, Fabric Language Kotlin, Mod Menu, YetAnotherConfigLib | bibliotecas (Mod Menu = botão "Mods") | sim | sim | só YACL (o Lunar traz a Fabric API) |
| OneConfig + PolyCompose | base da Polyfrost (menu: **Right Shift**) | sim | sim | - |
| VanillaHUD | HUD do jogo móvel e redimensionável | sim | sim | nativo |
| PolySprint | correr/agachar automático | sim | sim | nativo |
| PolyTime | hora do dia só no cliente (menu da OneConfig) | sim | sim | nativo |
| OverflowAnimations | animações da 1.7/1.8 | sim | sim | nativo |
| Sodium, Lithium, FerriteCore, Entity Culling | desempenho | sim | sim | nativo |
| ImmediatelyFast | desempenho do HUD/texto | sim | - | nativo |
| Podium | deixa o Sodium rodar em launcher derivado do Pojav | - | sim | - |
| Skyboxify | céu de texturas no formato da OptiFine (`/skyboxify`) | sim | sim | sim |
| Organize | pastas de resource packs | sim | sim | - |
| Iris | shaders (opcional) | opcional | - | - |
| Dynamic FPS | baixa o FPS com o jogo minimizado (opcional) | opcional | opcional | - |

## O que ficou de fora e por quê
- **Powns Coords HUD:** o código do port está em `mods-src/pownscoordshud`, mas não entra no pacote: era um segundo quadro de coordenadas no mesmo canto do DJTastyMod (que também mostra o FPS).
- **Simple Voice Chat:** só funciona se a rede tiver o plugin de voz. Fica de fora por padrão. Se a rede passar a usar, é só adicionar o jar do Modrinth.
- **In-Game Account Switcher (IAS):** guarda tokens de conta Microsoft. Não é distribuído; o login fica com o launcher.
- **ModernFix:** não há build Fabric para a 26.3 no Modrinth (conferido em 19/12/2026).
