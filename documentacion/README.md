# Documentación de Eco-Memorice

**Eco-Memorice** (`Juego-Ecologia`) es un juego educativo infantil en español pensado para enseñar a identificar residuos y asociarlos con su contenedor de reciclaje correspondiente mediante mecánicas de memorice.

Está desarrollado íntegramente con tecnologías web estándar (**HTML5**, **CSS3** y **JavaScript vanilla**), sin dependencias externas de ejecución ni herramientas de compilación, salvo la carga opcional de las tipografías `Fredoka` y `Nunito` desde Google Fonts.

---

## Índice de documentos

| Documento | Descripción |
| :--- | :--- |
| [arquitectura.md](./arquitectura.md) | Estructura de archivos, orden de carga, gestión de estado, flujo de pantallas y ciclo de partida. |
| [mecanicas-y-contenido.md](./mecanicas-y-contenido.md) | Modos de juego, niveles, categorías de reciclaje, mascota Hoji, pistas, estrellas e insignias. |
| [audio-y-accesibilidad.md](./audio-y-accesibilidad.md) | Síntesis de sonidos (Web Audio API), voz guía (Web Speech API), accesibilidad ARIA y diseño responsivo. |
| [guia-extension.md](./guia-extension.md) | Guía práctica para añadir nuevas categorías, insignias, niveles o efectos de sonido. |

---

## Inventario del proyecto

```text
Juego-Ecologia/
├── index.html          # Estructura HTML, pantallas (inicio, juego), HUD y modal de victoria
├── styles.css          # Estilos, animaciones CSS, cartas 3D, responsividad y accesibilidad
├── assets.js           # Datos educativos (CATEGORIES, BADGES) e ilustraciones SVG (Hoji y cartas)
├── audio.js            # Motor de sonido sintetizado (Web Audio API) y voz guía (Web Speech API)
├── game.js             # Lógica del juego, mazo, pistas, confeti y persistencia en localStorage
└── documentacion/      # Documentación técnica y funcional del proyecto en Markdown
```

---

## Características principales

- **Dos modos de juego**:
  - **Parejas Iguales (`classic`)**: emparejar dos cartas idénticas del mismo residuo.
  - **¡Al Contenedor! (`recycle`)**: emparejar cada residuo con su tacho o punto de reciclaje correcto.
- **Tres niveles de dificultad**: **Fácil** (6 cartas / 3 parejas), **Normal** (8 cartas / 4 parejas) y **Súper Eco** (12 cartas / 6 parejas).
- **Acompañamiento de "Hoji"**: mascota SVG con cuatro estados expresivos (`happy`, `curious`, `celebrate`, `oops`), burbuja de diálogo y mensajes motivadores.
- **Audio y voz integrados**: efectos sonoros generados en tiempo real con `AudioContext` (sin archivos `.mp3`/`.wav`) y narración opcional en español con `speechSynthesis`.
- **Progresión positiva**: sistema de **2 o 3 estrellas**, animación de confeti en `<canvas>` y **6 Eco-Insignias** persistidas localmente en `localStorage`.

---

## Cómo ejecutar el proyecto

Al tratarse de una aplicación web estática sin empaquetador ni backend:

1. **Abrir directamente en el navegador**: abrir el archivo `index.html` con cualquier navegador moderno.
2. **Opcional — servidor estático local** (recomendado para probar comportamientos consistentes de navegador):
   ```bash
   python3 -m http.server 8080
   ```
   Luego abrir `http://localhost:8080` en el navegador.

> **Nota sobre tipografías y voz**: si no hay conexión a internet, el navegador utilizará las fuentes de respaldo definidas en CSS (`"Comic Sans MS"`, `system-ui`, `sans-serif`). La voz guía depende de las voces en español instaladas en el sistema operativo o navegador.
