# Mecánicas de Juego y Contenido Educativo

Este documento describe las reglas de juego, los niveles de dificultad, las categorías ecológicas implementadas en `assets.js` y los sistemas de refuerzo positivo de `game.js`.

---

## 1. Modos de juego

| Modo (`state.mode`) | Nombre en UI | Regla de emparejamiento | Etiqueta superior de carta (`roleTag`) |
| :--- | :--- | :--- | :--- |
| `classic` | **Parejas Iguales** | Dos cartas idénticas del mismo residuo. | Nombre de la categoría (ej. `Plástico`, `Vidrio`). |
| `recycle` | **¡Al Contenedor!** | Una carta de residuo + una carta de su contenedor correspondiente. | `Residuo` o `Contenedor`. |

En ambos modos las cartas comparten el mismo `pairId` (el `id` de la categoría) y muestran el esquema de color de esa categoría al voltearse para reforzar visualmente la asociación entre residuo y contenedor.

---

## 2. Niveles de dificultad

Configurados en la constante `LEVELS` dentro de `game.js`:

| Clave (`level`) | Nombre | Parejas (`pairs`) | Cartas totales | Nivel siguiente (`next`) | Grilla en escritorio | Grilla en móvil (`<= 680px`) |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- |
| `easy` | **Fácil** | 3 | 6 | `normal` | 3 columnas | 2 columnas |
| `normal` | **Normal** | 4 | 8 | `super` | 4 columnas | 2 columnas |
| `super` | **Súper Eco** | 6 | 12 | `null` | 4 columnas | 3 columnas |

### Comportamiento del botón "Siguiente nivel" al ganar

En `handleWin()` y el evento de `#btn-next-level`:
- Si existe un nivel superior (`LEVELS[state.level].next`), avanza al siguiente nivel manteniendo el modo actual.
- Si el jugador está en `super` dentro del modo `classic`, el botón cambia a **"♻️ Probar ¡Al Contenedor!"** y pasa a `mode = "recycle"`, `level = "easy"`.
- Si el jugador completa `super` en modo `recycle`, el botón `#btn-next-level` se oculta.

---

## 3. Categorías de reciclaje (`CATEGORIES`)

Definidas en `assets.js` (`window.EcoAssets.CATEGORIES`). Cada categoría incluye ilustraciones SVG propias para el residuo (`itemSVG`) y para el contenedor (`binSVG`, generado con el helper `createBinSVG`).

| ID | Categoría (`name`) | Residuo (`itemName`) | Contenedor (`binName`) | Color principal | Tinte fondo (`bgTint`) | Borde (`borderColor`) | Ícono insignia |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `plastic` | Plástico | Botella | Tacho Amarillo | `#F59E0B` | `#FEF3C7` | `#FBBF24` | 🧴 |
| `paper` | Papel y Cartón | Caja de Cartón | Tacho Azul | `#2563EB` | `#DBEAFE` | `#60A5FA` | 📦 |
| `glass` | Vidrio | Frasco de Vidrio | Tacho Verde | `#16A34A` | `#DCFCE7` | `#4ADE80` | 🫙 |
| `organic` | Orgánico | Manzana | Compostera | `#92400E` | `#FFEDD5` | `#FB923C` | 🍎 |
| `metal` | Metales | Lata | Tacho Gris | `#475569` | `#E2E8F0` | `#94A3B8` | 🥫 |
| `battery` | Pilas | Pila Gastada | Punto Rojo | `#DC2626` | `#FEE2E2` | `#F87171` | 🔋 |

Al encontrar una pareja, Hoji muestra en la burbuja el texto educativo `cat.tip` y lo reproduce por voz si la voz guía está activada.

---

## 4. Mascota "Hoji" (`getMascotSVG`)

"Hoji" es una hojita ilustrada en SVG (`assets.js`) cuya expresión cambia según el momento de la partida:

| Estado (`mood`) | Cuándo se utiliza | Rasgos visuales |
| :--- | :--- | :--- |
| `happy` | Pantalla de inicio, comienzo de partida y al activar una pista. | Ojos abiertos con brillo y sonrisa amplia. |
| `curious` | Al voltear la primera carta del turno. | Ojos ligeramente más grandes y boca circular de sorpresa. |
| `celebrate` | Al acertar una pareja y en el modal de victoria. | Ojos arqueados felices, boca abierta sonriente y destellos (`✨`, `⭐`). |
| `oops` | Al fallar una pareja (`handleMismatch`). | Ceño/boca suavemente curvada hacia abajo sin gesto punitivo. |

Cuando una pareja no coincide, `game.js` selecciona aleatoriamente un mensaje amigable del arreglo `ENCOURAGEMENTS` (por ejemplo: *"¡Casi! Prueba otra carta, tú puedes 💪"*).

---

## 5. Sistema de pistas (`giveHint`)

El botón **Pista** (`#btn-hint`) ayuda sin penalización de intentos:

- No hace nada si el tablero está bloqueado (`state.isLocked`) o si la partida ya terminó.
- **Si ya hay 1 carta volteada**: busca su pareja exacta entre las cartas no emparejadas y la ilumina (`.hint-glow`).
- **Si no hay ninguna carta volteada**: toma la primera carta no emparejada disponible y su respectiva pareja, iluminando ambas.
- Reproduce `audio.playHint()`, muestra el mensaje *"¡Mira las cartas que brillan! ✨"* y desactiva el brillo tras `1800 ms`.

---

## 6. Evaluación por estrellas, confeti e insignias

### Estrellas
El juego siempre otorga al menos 2 estrellas para mantener una experiencia motivadora:
- **3 estrellas (`⭐⭐⭐`)**: si `state.moves <= state.totalPairs * 2`.
- **2 estrellas (`⭐⭐`)**: si `state.moves > state.totalPairs * 2`.

### Confeti (`launchConfetti`)
Al ganar se dibujan **110 rectángulos** de 6 colores (`#22C55E`, `#FACC15`, `#3B82F6`, `#F97316`, `#EC4899`, `#A855F7`) sobre `#confetti-canvas` usando `requestAnimationFrame`, con gravedad incremental (`vy += 0.06`) y rotación continua durante un máximo de `220` fotogramas.

### Eco-Insignias (`BADGES`) y persistencia
Definidas en `assets.js` y almacenadas en `localStorage` bajo la clave `"eco_memorice_badges_v1"`:

| Orden | ID | Ícono | Nombre |
| :---: | :--- | :---: | :--- |
| 1 | `sprout` | 🌱 | Semillita Eco |
| 2 | `sorter` | ♻️ | Súper Reciclador |
| 3 | `guardian` | 🌍 | Guardián Verde |
| 4 | `star` | 🌟 | Estrella del Planeta |
| 5 | `tree` | 🌳 | Amigo del Bosque |
| 6 | `rainbow` | 🌈 | Eco-Campeón |

En cada victoria, `unlockNextBadge()` desbloquea la primera insignia pendiente en orden secuencial. Si ya se desbloquearon las 6, selecciona una insignia al azar de las obtenidas y la muestra en el modal con la etiqueta *"¡Insignia de Campeón!"* en lugar de *"¡Nueva Eco-Insignia!"*. Las operaciones de `localStorage` están envueltas en bloques `try/catch` para evitar errores si el almacenamiento está restringido.
