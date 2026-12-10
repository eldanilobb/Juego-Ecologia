# Guía de Extensión y Mantenimiento

Esta guía resume cómo ampliar o personalizar **Eco-Memorice** respetando la estructura actual de `assets.js`, `audio.js`, `game.js`, `index.html` y `styles.css`.

---

## 1. Cómo añadir una nueva categoría de reciclaje

Las categorías se encuentran en el arreglo `CATEGORIES` dentro de `assets.js` (`window.EcoAssets`).

1. Agrega un nuevo objeto al arreglo `CATEGORIES` con las propiedades requeridas por `game.js`:
   ```js
   {
     id: "tetra",
     name: "Tetra Pak",
     itemName: "Envase de Leche",
     binName: "Tacho Amarillo",
     color: "#0EA5E9",
     bgTint: "#E0F2FE",
     borderColor: "#38BDF8",
     badgeIcon: "🥛",
     tip: "¡Muy bien! Los envases limpios se pueden reciclar.",
     voiceTip: "¡Muy bien! Los envases limpios se pueden reciclar.",
     itemSVG: `<svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">...</svg>`,
     binSVG: createBinSVG({
       bodyColor: "#FACC15",
       darkColor: "#CA8A04",
       lightColor: "#FEF08A",
       labelIcon: "♻️"
     })
   }
   ```
2. **Consideraciones**:
   - El campo `id` debe ser único, ya que se usa como `pairId` y prefijo de `uid` en `buildDeck()`.
   - `buildDeck(mode, pairCount)` baraja `CATEGORIES` y toma `pairCount` elementos, por lo que añadir más de 6 categorías aumentará la variedad de cartas en todos los niveles sin romper las grillas existentes.
   - Si en el futuro un nivel solicita más parejas que `CATEGORIES.length`, `slice(0, pairCount)` limitaría el mazo al máximo disponible en `CATEGORIES`; asegúrate de mantener `CATEGORIES.length >= max(LEVELS[k].pairs)`.

---

## 2. Cómo añadir o modificar niveles

En `game.js`, los niveles se configuran en `LEVELS`:

```js
const LEVELS = {
  easy: { key: "easy", label: "Fácil", pairs: 3, next: "normal" },
  normal: { key: "normal", label: "Normal", pairs: 4, next: "super" },
  super: { key: "super", label: "Súper Eco", pairs: 6, next: null }
};
```

Para agregar un nuevo nivel (o ajustar uno existente):

1. Actualiza o agrega la entrada en `LEVELS` en `game.js` (verificando que `CATEGORIES.length >= pairs`).
2. Agrega el botón selector correspondiente en `index.html` dentro de `.level-grid` con `class="level-pill"`, `data-level="<clave>"`, `role="radio"` y `aria-checked="false"`.
3. Define la regla de grilla `.game-board.level-<clave>` en `styles.css` (tanto para escritorio como dentro de `@media (max-width: 680px)`).

---

## 3. Cómo añadir nuevas Eco-Insignias

1. En `assets.js`, agrega entradas al arreglo `BADGES`:
   ```js
   { id: "water", icon: "💧", name: "Guardián del Agua" }
   ```
2. `renderBadgesStrip()` en `game.js` genera automáticamente un `.badge-slot` por cada elemento de `BADGES`, y `unlockNextBadge()` desbloqueará las nuevas insignias en orden sin alterar las ya guardadas en `localStorage` (`eco_memorice_badges_v1`).

---

## 4. Cómo añadir nuevos sonidos o ajustar la voz guía

En `audio.js`:

- **Nuevo efecto sonoro**: crea una función que invoque `playTone(freq, duration, { type, volume, delay, slideTo })` y expónla en el objeto `return { ... }` de `window.EcoAudio`.
- **Ajuste de voz guía**: en `speak(text)`, puedes ajustar `utter.rate`, `utter.pitch` y `utter.volume`, o ampliar la lista de prioridad de códigos de idioma en `loadVoices()` (actualmente `es-419`, `es-mx`, `es-cl`, `es`).

---

## 5. Buenas prácticas al editar

- Mantener el orden de carga de scripts en `index.html` (`assets.js` → `audio.js` → `game.js`) porque `game.js` desestructura `window.EcoAssets` y `window.EcoAudio` al evaluarse.
- Conservar los atributos `aria-label`, `aria-checked`, `aria-pressed` y `aria-live` al modificar botones o cartas para no degradar la accesibilidad con lectores de pantalla o teclado.
- Respetar las variables CSS personalizadas (`--card-bg`, `--card-border`, `--card-color`) aplicadas dinámicamente por `renderBoard()` sobre cada `.memory-card`.
