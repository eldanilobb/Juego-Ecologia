# Arquitectura del Proyecto

Eco-Memorice sigue una arquitectura modular sencilla basada en **IIFE** (*Immediately Invoked Function Expressions*) sobre el objeto global `window`, separando datos visuales (`assets.js`), motor de audio (`audio.js`) y lógica de control/UI (`game.js`).

---

## 1. Carga de scripts y dependencias

En [index.html](../index.html), los scripts se cargan al final del `<body>` con el atributo `defer`, garantizando que el DOM esté analizado y manteniendo el orden estricto de ejecución:

```html
<script src="assets.js" defer></script>
<script src="audio.js" defer></script>
<script src="game.js" defer></script>
```

| Módulo | Archivo | Expone / Consume |
| :--- | :--- | :--- |
| Recursos y datos | `assets.js` | Expone `window.EcoAssets` (`CATEGORIES`, `BADGES`, `getMascotSVG`). |
| Audio y voz | `audio.js` | Expone `window.EcoAudio` (efectos Web Audio y síntesis de voz). |
| Controlador principal | `game.js` | Consume `window.EcoAssets` y `window.EcoAudio`; gestiona el DOM, estado y eventos. |

---

## 2. Estructura de la interfaz en `index.html`

El documento HTML se organiza en capas visuales y vistas mutuamente excluyentes:

1. **Fondo decorativo (`.scene-bg`, `aria-hidden="true"`)**: sol animado (`.sun`), tres nubes (`.cloud-1`, `.cloud-2`, `.cloud-3`) y colinas (`.hill-back`, `.hill-front`).
2. **Capa de celebración (`#confetti-canvas`, `aria-hidden="true"`)**: `<canvas>` fijo a pantalla completa usado por `launchConfetti()`.
3. **Contenedor principal (`.app-shell`)**:
   - **Barra superior (`.top-bar`)**: botón `#btn-home` (oculto en la pantalla de inicio), insignia de marca (`.brand-badge`) y controles de sonido (`#btn-sound`) y voz (`#btn-voice`).
   - **Pantalla de inicio (`#screen-start`)**: mascota inicial (`#hero-mascot`), selector de modo (`.choice-card[data-mode]`), selector de nivel (`.level-pill[data-level]`), botón `#btn-play` y tira de insignias (`#badges-list`).
   - **Pantalla de juego (`#screen-game`)**:
     - HUD (`.game-hud`): mascota `#game-mascot`, burbuja de estado `#mascot-message`, contadores `#stat-pairs` y `#stat-moves`, y botones `#btn-hint` y `#btn-restart`.
     - Tablero (`.board-wrapper` > `#game-board`).
4. **Modal de victoria (`#win-modal`)**: diálogo modal superpuesto con mascota celebrando (`#win-mascot`), estrellas (`#win-stars`), detalle de insignia (`#win-badge-box`) y botones de acción (`#btn-play-again`, `#btn-next-level`, `#btn-win-home`).

---

## 3. Gestión de estado (`game.js`)

El estado completo de la partida reside en el objeto `state`:

```js
const state = {
  mode: "classic",              // "classic" | "recycle"
  level: "easy",                // "easy" | "normal" | "super"
  deck: [],                     // Arreglo mezclado de objetos carta
  flipped: [],                  // Cartas volteadas en el turno actual (máx. 2)
  matchedCount: 0,              // Parejas resueltas en la partida actual
  totalPairs: 3,                // Total de parejas del nivel activo
  moves: 0,                     // Intentos realizados (1 intento = 2 cartas volteadas)
  isLocked: false,              // Bloquea toques mientras se resuelve una pareja o error
  hintTimeout: null,            // Identificador del temporizador de pista activa
  unlockedBadges: loadBadges()  // IDs de insignias cargados desde localStorage
};
```

### Referencias DOM centralizadas (`els`)

Al iniciar el módulo, `game.js` cachea en `els` todas las referencias a elementos del DOM (pantallas, botones, contadores, tablero, modal, canvas y listas de selectores) para evitar consultas repetidas durante el juego.

---

## 4. Flujo de ejecución y ciclo de partida

```mermaid
flowchart TD
    A["init(): renderiza Hoji, insignias y registra eventos"] --> B["Pantalla Inicio (#screen-start)"]
    B -->|"Clic en ¡A Jugar! (#btn-play)"| C["startGame()"]
    C --> D["buildDeck(mode, pairs) + renderBoard()"]
    D --> E["Turno: espera clic en carta (handleCardTap)"]
    E -->|"1ª carta volteada"| F["Hoji en estado 'curious'"]
    F --> E
    E -->|"2ª carta volteada (state.moves += 1, state.isLocked = true)"| G{"¿first.pairId === second.pairId?"}
    G -->|"Sí"| H["handleMatch(): +1 pareja, sonido, tip educativo"]
    G -->|"No"| I["handleMismatch(): sonido suave, ánimo, voltea tras 1150 ms"]
    I --> E
    H --> J{"¿matchedCount === totalPairs?"}
    J -->|"No"| E
    J -->|"Sí (tras 900 ms)"| K["handleWin(): confeti, estrellas, insignia y modal"]
    K -->|"Jugar de nuevo / Siguiente nivel"| C
    K -->|"Menú principal"| B
```

### Detalle de temporizaciones en el turno

- **Acierto (`handleMatch`)**:
  - A los `260 ms`: reproduce `audio.playMatch()`, marca ambas cartas con `.matched` y `.just-matched`, deshabilita los botones (`disabled = true`), muestra a Hoji en estado `celebrate` con `cat.tip` (y locución opcional), y desbloquea `state.isLocked = false`.
  - A los `600 ms` posteriores: elimina la clase `.just-matched`.
  - Si se completaron todas las parejas (`state.matchedCount === state.totalPairs`): programa `handleWin()` a los `900 ms`.
- **Error (`handleMismatch`)**:
  - A los `320 ms`: reproduce `audio.playMismatch()`, añade `.mismatch` a ambas cartas y muestra a Hoji en estado `oops` con una frase aleatoria de `ENCOURAGEMENTS`.
  - A los `1150 ms`: quita `.flipped` y `.mismatch`, restaura el `aria-label` a `"Carta X, boca abajo"`, vacía `state.flipped` y libera `state.isLocked = false`.
- **Pista (`giveHint`)**:
  - Activa `.hint-glow` sobre 1 o 2 cartas no emparejadas durante `1800 ms` (`state.hintTimeout`). Si el usuario toca una carta o cambia de pantalla antes, `clearHint()` cancela el temporizador y limpia las clases.

---

## 5. Construcción del mazo (`buildDeck`)

`buildDeck(mode, pairCount)` mezcla las 6 categorías de `CATEGORIES` mediante el algoritmo Fisher-Yates (`shuffle`) y toma las primeras `pairCount`:

- En modo `"classic"`: genera 2 copias de tipo `"item"` por categoría (`uid: "${cat.id}-item-1"` y `"${cat.id}-item-2"`), con `roleTag: cat.name` y `label: cat.itemName`.
- En modo `"recycle"`: genera 1 carta `"item"` (`roleTag: "Residuo"`, `label: cat.itemName`, `svg: cat.itemSVG`) y 1 carta `"bin"` (`roleTag: "Contenedor"`, `label: cat.binName`, `svg: cat.binSVG`).

Finalmente vuelve a barajar todas las cartas resultantes y `renderBoard()` asigna a cada botón las variables CSS personalizadas `--card-bg`, `--card-border` y `--card-color` tomadas de `card.category`.
