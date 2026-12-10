# Audio, Voz Guía, Accesibilidad y Diseño Responsivo

Este documento detalla el subsistema de audio (`audio.js`) y las medidas de accesibilidad y adaptación visual implementadas en `index.html` y `styles.css`.

---

## 1. Motor de sonido sintetizado (`audio.js`)

El módulo `window.EcoAudio` genera todos los efectos sonoros en tiempo real usando la **Web Audio API** (`window.AudioContext || window.webkitAudioContext`), evitando la carga de archivos de audio externos.

### Inicialización y envolvente

- `ensureContext()` crea el `AudioContext` de forma diferida al primer evento de audio y llama a `ctx.resume()` si el contexto se encuentra suspendido por políticas de reproducción automática del navegador.
- `playTone(freq, duration, options)` crea un oscilador y un nodo `GainNode` con ataque suave (`0.018 s` hasta `volume`) y caída exponencial hasta `0.001`, evitando chasquidos. Opcionalmente realiza barridos de frecuencia (`slideTo`).

### Catálogo de efectos

| Método | Uso en el juego | Parámetros principales |
| :--- | :--- | :--- |
| `playFlip()` | Al voltear una carta. | Onda `triangle`, `340 Hz` → `540 Hz`, `0.11 s`. |
| `playClick()` | Al pulsar botones de menú y controles. | Onda `sine`, `460 Hz` → `620 Hz`, `0.07 s`. |
| `playMatch()` | Al emparejar dos cartas correctamente. | Acorde arpegiado Do-Mi-Sol-Do (`523.25`, `659.25`, `783.99`, `1046.5 Hz`), onda `triangle`, retardos de `0.075 s`. |
| `playMismatch()` | Cuando dos cartas no coinciden. | Dos tonos suaves descendentes (`320 → 245 Hz` y `245 → 200 Hz`), onda `sine`. |
| `playHint()` | Al activar una pista. | Dos tonos ascendentes (`698.46 Hz` y `880 Hz`), onda `sine`. |
| `playWin()` | Al completar el tablero. | Melodía de 6 notas en Do mayor (`523.25` a `1046.5 Hz`), onda `triangle`. |

---

## 2. Voz guía en español (`speechSynthesis`)

Cuando `voiceEnabled` es `true` y el navegador soporta `window.speechSynthesis`:

- **Selección de voz (`loadVoices`)**: busca voces disponibles priorizando en este orden:
  1. `es-419` (Español Latinoamérica)
  2. `es-mx` (México)
  3. `es-cl` (Chile)
  4. Cualquier voz cuyo código comience por `es`
  - También escucha el evento `onvoiceschanged` para navegadores que cargan las voces de forma asíncrona.
- **Parámetros de locución (`speak`)**:
  - Cancela cualquier locución en curso (`speechSynthesis.cancel()`) antes de hablar.
  - Configura `rate = 0.98`, `pitch = 1.15` (tono ligeramente agudo y amigable) y `volume = 0.95`.
  - Si no encontró una voz específica, usa `"es-ES"` como idioma por defecto.
  - Está protegido con `try/catch` para fallar en silencio si el navegador bloquea la síntesis.
- **Control manual**:
  - `setSoundEnabled(val)` / `isSoundEnabled()`: activa o silencia los efectos Web Audio (`#btn-sound`).
  - `setVoiceEnabled(val)` / `isVoiceEnabled()`: activa o silencia la voz guía (`#btn-voice`), llamando a `stopSpeaking()` al desactivarse. Al reactivarse desde el botón superior, dice `"¡Hola! ¡Vamos a reciclar juntos!"`.

---

## 3. Accesibilidad (A11y)

El proyecto incorpora múltiples prácticas de accesibilidad en HTML, CSS y JS:

- **Semántica y roles ARIA**:
  - Selectores de modo y nivel con `role="radiogroup"` y `role="radio"` junto con `aria-checked="true" | "false"`.
  - Botones de sonido y voz con `aria-pressed="true" | "false"`.
  - Burbuja de la mascota (`#mascot-message`) con `role="status"` y `aria-live="polite"` para anunciar mensajes sin interrumpir al usuario.
  - Tablero (`#game-board`) con `role="grid"` y etiquetas dinámicas en cada carta (`"Carta N, boca abajo"` al ocultarse y `"<label> (<roleTag>)"` al voltearse).
  - Modal de victoria (`#win-modal`) con `role="dialog"`, `aria-modal="true"` y `aria-labelledby="win-title"`.
  - Elementos puramente decorativos (`.scene-bg`, `#confetti-canvas`, SVGs de mascota y cartas) marcados con `aria-hidden="true"`.
- **Foco por teclado**:
  - Las cartas son elementos `<button type="button">` nativos con estilo de foco visible (`.memory-card:focus-visible .card-inner` con halo amarillo `#facc15`).
- **Movimiento reducido**:
  - En `styles.css`, la regla `@media (prefers-reduced-motion: reduce)` reduce animaciones y transiciones a `0.01ms` para usuarios sensibles al movimiento.

---

## 4. Diseño visual y responsividad (`styles.css`)

- **Tokens CSS (`:root`)**: define tipografías (`--font-display`, `--font-body`), paleta (`--sky-top`, `--sky-bottom`, `--meadow-back`, `--meadow-front`, `--green-main`, `--amber-main`, `--blue-main`), sombras (`--shadow-soft`, `--shadow-card`) y radios (`--radius-xl`, `--radius-lg`, `--radius-md`).
- **Cartas 3D**: implementadas con `perspective: 1000px`, `transform-style: preserve-3d`, `backface-visibility: hidden` y rotación `rotateY(180deg)` al aplicar `.flipped` o `.matched`.
- **Breakpoint móvil (`@media (max-width: 680px)`)**:
  - Apila las opciones de modo en 1 columna (`.mode-grid`).
  - Ajusta el número de columnas del tablero según el nivel (2 columnas en `easy` y `normal`, 3 columnas en `super`).
  - Reduce tamaños de mascota mini (`52px`), márgenes y etiquetas, y oculta `.pill-label` en el botón de inicio de la barra superior para ahorrar espacio.
