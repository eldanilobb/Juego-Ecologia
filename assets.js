/* ==========================================================================
   Eco-Memorice - Ilustraciones SVG amigables y datos educativos
   ========================================================================== */

window.EcoAssets = (function () {
  /**
   * Genera un contenedor de reciclaje kawaii en SVG con color e ícono propios
   */
  function createBinSVG({ bodyColor, darkColor, lightColor, labelIcon }) {
    return `
      <svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <!-- Sombra suave -->
        <ellipse cx="60" cy="109" rx="34" ry="6" fill="rgba(0,0,0,0.12)"/>
        <!-- Tapa -->
        <rect x="24" y="24" width="72" height="14" rx="7" fill="${darkColor}"/>
        <rect x="46" y="16" width="28" height="10" rx="5" fill="${darkColor}"/>
        <rect x="30" y="27" width="60" height="4" rx="2" fill="${lightColor}" opacity="0.5"/>
        <!-- Cuerpo del contenedor -->
        <path d="M29 38 H91 L85 103 C84.5 106 82 108 79 108 H41 C38 108 35.5 106 35 103 L29 38 Z" fill="${bodyColor}"/>
        <!-- Brillo lateral -->
        <path d="M35 43 L39 100" stroke="${lightColor}" stroke-width="5" stroke-linecap="round" opacity="0.45"/>
        <!-- Carita tierna -->
        <circle cx="48" cy="59" r="4.5" fill="#1F2937"/>
        <circle cx="46.7" cy="57.5" r="1.5" fill="#FFFFFF"/>
        <circle cx="72" cy="59" r="4.5" fill="#1F2937"/>
        <circle cx="70.7" cy="57.5" r="1.5" fill="#FFFFFF"/>
        <ellipse cx="40" cy="64" rx="4" ry="2.2" fill="#FF8FA3" opacity="0.7"/>
        <ellipse cx="80" cy="64" rx="4" ry="2.2" fill="#FF8FA3" opacity="0.7"/>
        <path d="M54 63 Q60 69 66 63" fill="none" stroke="#1F2937" stroke-width="3" stroke-linecap="round"/>
        <!-- Medallón de reciclaje -->
        <circle cx="60" cy="86" r="14" fill="#FFFFFF" opacity="0.92"/>
        <text x="60" y="92" text-anchor="middle" font-size="16">${labelIcon}</text>
      </svg>
    `;
  }

  /**
   * 6 categorías de reciclaje con residuos y contenedores
   */
  const CATEGORIES = [
    {
      id: "plastic",
      name: "Plástico",
      itemName: "Botella",
      binName: "Tacho Amarillo",
      color: "#F59E0B",
      bgTint: "#FEF3C7",
      borderColor: "#FBBF24",
      badgeIcon: "🧴",
      tip: "¡Súper! La botella de plástico va en el tacho amarillo.",
      voiceTip: "¡Súper! La botella de plástico va en el tacho amarillo.",
      itemSVG: `
        <svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <ellipse cx="60" cy="109" rx="24" ry="5" fill="rgba(0,0,0,0.1)"/>
          <!-- Tapita -->
          <rect x="49" y="13" width="22" height="12" rx="4" fill="#F59E0B"/>
          <rect x="47" y="23" width="26" height="5" rx="2.5" fill="#D97706"/>
          <!-- Cuerpo botella -->
          <path d="M51 28 H69 L78 46 C81 51 82 56 82 62 V97 C82 103 77 107 71 107 H49 C43 107 38 103 38 97 V62 C38 56 39 51 42 46 L51 28 Z" fill="#93C5FD" stroke="#3B82F6" stroke-width="3"/>
          <!-- Brillo del agua/plástico -->
          <path d="M45 52 V94" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
          <!-- Etiqueta amarilla -->
          <rect x="39.5" y="61" width="41" height="28" rx="4" fill="#FDE047"/>
          <!-- Carita feliz en la etiqueta -->
          <circle cx="52" cy="72" r="3.5" fill="#1F2937"/>
          <circle cx="68" cy="72" r="3.5" fill="#1F2937"/>
          <path d="M55 79 Q60 84 65 79" fill="none" stroke="#1F2937" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="46" cy="76" r="2.6" fill="#FB7185" opacity="0.65"/>
          <circle cx="74" cy="76" r="2.6" fill="#FB7185" opacity="0.65"/>
        </svg>
      `,
      binSVG: createBinSVG({
        bodyColor: "#FACC15",
        darkColor: "#CA8A04",
        lightColor: "#FEF08A",
        labelIcon: "♻️"
      })
    },
    {
      id: "paper",
      name: "Papel y Cartón",
      itemName: "Caja de Cartón",
      binName: "Tacho Azul",
      color: "#2563EB",
      bgTint: "#DBEAFE",
      borderColor: "#60A5FA",
      badgeIcon: "📦",
      tip: "¡Genial! El papel y el cartón van en el tacho azul.",
      voiceTip: "¡Genial! El papel y el cartón van en el tacho azul.",
      itemSVG: `
        <svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <ellipse cx="60" cy="108" rx="34" ry="6" fill="rgba(0,0,0,0.1)"/>
          <!-- Solapas abiertas -->
          <path d="M26 44 L16 30 L48 26 L56 44 Z" fill="#E5A96F" stroke="#B4763E" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M94 44 L104 30 L72 26 L64 44 Z" fill="#E5A96F" stroke="#B4763E" stroke-width="2.5" stroke-linejoin="round"/>
          <!-- Interior oscuro -->
          <polygon points="28,44 92,44 82,34 38,34" fill="#9A5F2C"/>
          <!-- Cuerpo caja -->
          <rect x="26" y="44" width="68" height="60" rx="8" fill="#D99B60" stroke="#B4763E" stroke-width="2.5"/>
          <!-- Cinta adhesiva azul -->
          <rect x="52" y="44" width="16" height="16" rx="2" fill="#60A5FA"/>
          <!-- Carita feliz -->
          <circle cx="47" cy="72" r="4.2" fill="#1F2937"/>
          <circle cx="45.8" cy="70.8" r="1.4" fill="#FFFFFF"/>
          <circle cx="73" cy="72" r="4.2" fill="#1F2937"/>
          <circle cx="71.8" cy="70.8" r="1.4" fill="#FFFFFF"/>
          <path d="M53 81 Q60 88 67 81" fill="none" stroke="#1F2937" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="39" cy="77" rx="4" ry="2.2" fill="#FB7185" opacity="0.65"/>
          <ellipse cx="81" cy="77" rx="4" ry="2.2" fill="#FB7185" opacity="0.65"/>
        </svg>
      `,
      binSVG: createBinSVG({
        bodyColor: "#3B82F6",
        darkColor: "#1D4ED8",
        lightColor: "#93C5FD",
        labelIcon: "📄"
      })
    },
    {
      id: "glass",
      name: "Vidrio",
      itemName: "Frasco de Vidrio",
      binName: "Tacho Verde",
      color: "#16A34A",
      bgTint: "#DCFCE7",
      borderColor: "#4ADE80",
      badgeIcon: "🫙",
      tip: "¡Bravo! Los frascos de vidrio van en el tacho verde.",
      voiceTip: "¡Bravo! Los frascos de vidrio van en el tacho verde.",
      itemSVG: `
        <svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <ellipse cx="60" cy="109" rx="28" ry="5" fill="rgba(0,0,0,0.1)"/>
          <!-- Tapa metálica -->
          <rect x="38" y="18" width="44" height="13" rx="5" fill="#F97316" stroke="#C2410C" stroke-width="2.5"/>
          <line x1="46" y1="20" x2="46" y2="29" stroke="#FDBA74" stroke-width="2"/>
          <line x1="56" y1="20" x2="56" y2="29" stroke="#FDBA74" stroke-width="2"/>
          <line x1="66" y1="20" x2="66" y2="29" stroke="#FDBA74" stroke-width="2"/>
          <line x1="74" y1="20" x2="74" y2="29" stroke="#FDBA74" stroke-width="2"/>
          <!-- Cuerpo del frasco -->
          <path d="M40 31 H80 L87 44 C89 48 90 52 90 57 V94 C90 101 84 106 77 106 H43 C36 106 30 101 30 94 V57 C30 52 31 48 33 44 L40 31 Z" fill="#BBF7D0" stroke="#22C55E" stroke-width="3"/>
          <!-- Destellos de vidrio -->
          <path d="M39 51 V91" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" opacity="0.8"/>
          <path d="M81 52 V66" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.65"/>
          <!-- Carita tierna -->
          <circle cx="50" cy="69" r="4" fill="#1F2937"/>
          <circle cx="48.8" cy="67.7" r="1.4" fill="#FFFFFF"/>
          <circle cx="70" cy="69" r="4" fill="#1F2937"/>
          <circle cx="68.8" cy="67.7" r="1.4" fill="#FFFFFF"/>
          <path d="M54 78 Q60 84 66 78" fill="none" stroke="#1F2937" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="43" cy="74" r="3" fill="#FB7185" opacity="0.6"/>
          <circle cx="77" cy="74" r="3" fill="#FB7185" opacity="0.6"/>
        </svg>
      `,
      binSVG: createBinSVG({
        bodyColor: "#22C55E",
        darkColor: "#15803D",
        lightColor: "#86EFAC",
        labelIcon: "✨"
      })
    },
    {
      id: "organic",
      name: "Orgánico",
      itemName: "Manzana",
      binName: "Compostera",
      color: "#92400E",
      bgTint: "#FFEDD5",
      borderColor: "#FB923C",
      badgeIcon: "🍎",
      tip: "¡Mmm! Los restos de fruta ayudan a hacer tierra rica en la compostera.",
      voiceTip: "¡Muy bien! Los restos de fruta hacen tierra rica en la compostera.",
      itemSVG: `
        <svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <ellipse cx="60" cy="109" rx="28" ry="5" fill="rgba(0,0,0,0.1)"/>
          <!-- Tallo y hojita -->
          <path d="M60 35 Q62 20 68 16" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
          <path d="M62 27 C74 16 90 22 86 34 C76 38 66 34 62 27 Z" fill="#4ADE80" stroke="#16A34A" stroke-width="2.5"/>
          <!-- Manzana mordidita -->
          <path d="M60 37 C46 28 24 38 25 65 C26 91 44 106 55 104 C58 103 60 101 60 101 C60 101 62 103 65 104 C76 106 94 91 95 65 C96 38 74 28 60 37 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5"/>
          <!-- Brillo -->
          <path d="M36 53 Q39 44 47 43" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.65"/>
          <!-- Carita feliz -->
          <circle cx="49" cy="68" r="4" fill="#1F2937"/>
          <circle cx="47.8" cy="66.8" r="1.4" fill="#FFFFFF"/>
          <circle cx="71" cy="68" r="4" fill="#1F2937"/>
          <circle cx="69.8" cy="66.8" r="1.4" fill="#FFFFFF"/>
          <path d="M54 77 Q60 83 66 77" fill="none" stroke="#1F2937" stroke-width="2.8" stroke-linecap="round"/>
          <ellipse cx="42" cy="73" rx="3.5" ry="2" fill="#FDA4AF" opacity="0.8"/>
          <ellipse cx="78" cy="73" rx="3.5" ry="2" fill="#FDA4AF" opacity="0.8"/>
        </svg>
      `,
      binSVG: createBinSVG({
        bodyColor: "#B45309",
        darkColor: "#78350F",
        lightColor: "#FDBA74",
        labelIcon: "🌱"
      })
    },
    {
      id: "metal",
      name: "Metales",
      itemName: "Lata",
      binName: "Tacho Gris",
      color: "#475569",
      bgTint: "#E2E8F0",
      borderColor: "#94A3B8",
      badgeIcon: "🥫",
      tip: "¡Fantástico! Las latas de metal se reciclan en el tacho gris.",
      voiceTip: "¡Fantástico! Las latas de metal se reciclan en el tacho gris.",
      itemSVG: `
        <svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <ellipse cx="60" cy="109" rx="26" ry="5" fill="rgba(0,0,0,0.12)"/>
          <!-- Cuerpo lata -->
          <rect x="35" y="25" width="50" height="78" rx="10" fill="#CBD5E1" stroke="#64748B" stroke-width="3"/>
          <!-- Borde superior e inferior -->
          <ellipse cx="60" cy="27" rx="24" ry="7" fill="#E2E8F0" stroke="#64748B" stroke-width="2.5"/>
          <ellipse cx="60" cy="27" rx="13" ry="3.5" fill="#94A3B8"/>
          <!-- Franja de color turquesa -->
          <rect x="36.5" y="45" width="47" height="38" fill="#38BDF8"/>
          <!-- Brillo metálico -->
          <rect x="42" y="34" width="6" height="62" rx="3" fill="#FFFFFF" opacity="0.5"/>
          <!-- Carita feliz -->
          <circle cx="51" cy="60" r="3.8" fill="#1F2937"/>
          <circle cx="49.8" cy="58.8" r="1.3" fill="#FFFFFF"/>
          <circle cx="69" cy="60" r="3.8" fill="#1F2937"/>
          <circle cx="67.8" cy="58.8" r="1.3" fill="#FFFFFF"/>
          <path d="M54 69 Q60 75 66 69" fill="none" stroke="#1F2937" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="44" cy="65" r="2.8" fill="#FB7185" opacity="0.65"/>
          <circle cx="76" cy="65" r="2.8" fill="#FB7185" opacity="0.65"/>
        </svg>
      `,
      binSVG: createBinSVG({
        bodyColor: "#64748B",
        darkColor: "#334155",
        lightColor: "#CBD5E1",
        labelIcon: "⚙️"
      })
    },
    {
      id: "battery",
      name: "Pilas",
      itemName: "Pila Gastada",
      binName: "Punto Rojo",
      color: "#DC2626",
      bgTint: "#FEE2E2",
      borderColor: "#F87171",
      badgeIcon: "🔋",
      tip: "¡Excelente! Las pilas gastadas siempre van al contenedor rojo especial.",
      voiceTip: "¡Excelente! Las pilas gastadas van al contenedor rojo especial.",
      itemSVG: `
        <svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
          <ellipse cx="60" cy="109" rx="24" ry="5" fill="rgba(0,0,0,0.12)"/>
          <!-- Borne superior -->
          <rect x="50" y="14" width="20" height="9" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="2.5"/>
          <!-- Cuerpo pila -->
          <rect x="37" y="23" width="46" height="82" rx="10" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
          <!-- Parte inferior negra -->
          <path d="M38.5 76 H81.5 V95 C81.5 100 77.5 103.5 73 103.5 H47 C42.5 103.5 38.5 100 38.5 95 V76 Z" fill="#1F2937"/>
          <!-- Símbolo + y rayo -->
          <text x="60" y="42" text-anchor="middle" font-size="18" font-weight="900" fill="#FEF08A">+</text>
          <!-- Carita tierna -->
          <circle cx="51" cy="56" r="3.6" fill="#1F2937"/>
          <circle cx="50" cy="55" r="1.2" fill="#FFFFFF"/>
          <circle cx="69" cy="56" r="3.6" fill="#1F2937"/>
          <circle cx="68" cy="55" r="1.2" fill="#FFFFFF"/>
          <path d="M55 64 Q60 69 65 64" fill="none" stroke="#1F2937" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Rayito abajo -->
          <text x="60" y="95" text-anchor="middle" font-size="16">⚡</text>
        </svg>
      `,
      binSVG: createBinSVG({
        bodyColor: "#EF4444",
        darkColor: "#991B1B",
        lightColor: "#FCA5A5",
        labelIcon: "⚡"
      })
    }
  ];

  /**
   * Mascota "Hoji" la Hojita Eco-Amiga con diferentes expresiones
   */
  function getMascotSVG(mood = "happy") {
    let eyes = `
      <circle cx="46" cy="60" r="5" fill="#1F2937"/>
      <circle cx="44.3" cy="58.2" r="1.8" fill="#FFFFFF"/>
      <circle cx="74" cy="60" r="5" fill="#1F2937"/>
      <circle cx="72.3" cy="58.2" r="1.8" fill="#FFFFFF"/>
    `;
    let mouth = `<path d="M51 71 Q60 80 69 71" fill="none" stroke="#1F2937" stroke-width="3.6" stroke-linecap="round"/>`;
    let sparkles = "";

    if (mood === "celebrate") {
      eyes = `
        <path d="M40 60 Q46 53 52 60" fill="none" stroke="#1F2937" stroke-width="4" stroke-linecap="round"/>
        <path d="M68 60 Q74 53 80 60" fill="none" stroke="#1F2937" stroke-width="4" stroke-linecap="round"/>
      `;
      mouth = `<path d="M49 69 Q60 84 71 69 Z" fill="#FB7185" stroke="#1F2937" stroke-width="3" stroke-linejoin="round"/>`;
      sparkles = `
        <text x="12" y="34" font-size="18">✨</text>
        <text x="90" y="32" font-size="18">⭐</text>
      `;
    } else if (mood === "curious") {
      eyes = `
        <circle cx="46" cy="59" r="5.5" fill="#1F2937"/>
        <circle cx="44.5" cy="57.2" r="2" fill="#FFFFFF"/>
        <circle cx="74" cy="59" r="5.5" fill="#1F2937"/>
        <circle cx="72.5" cy="57.2" r="2" fill="#FFFFFF"/>
      `;
      mouth = `<circle cx="60" cy="73" r="4.2" fill="#1F2937"/>`;
    } else if (mood === "oops") {
      mouth = `<path d="M53 74 Q60 69 67 74" fill="none" stroke="#1F2937" stroke-width="3.4" stroke-linecap="round"/>`;
    }

    return `
      <svg viewBox="0 0 120 120" class="mascot-svg mood-${mood}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        ${sparkles}
        <!-- Sombra -->
        <ellipse cx="60" cy="111" rx="28" ry="5" fill="rgba(0,0,0,0.12)"/>
        <!-- Patitas -->
        <path d="M47 97 V107" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
        <path d="M73 97 V107" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
        <!-- Brazos -->
        <path d="M26 71 Q16 62 20 53" fill="none" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
        <path d="M94 71 Q104 62 100 53" fill="none" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
        <!-- Cuerpo de hojita -->
        <path d="M60 14 C86 24 99 52 94 79 C90 96 76 104 60 104 C44 104 30 96 26 79 C21 52 34 24 60 14 Z" fill="#4ADE80" stroke="#16A34A" stroke-width="3.5"/>
        <!-- Nervadura sutil -->
        <path d="M60 22 V42" stroke="#22C55E" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
        <!-- Brillo -->
        <path d="M39 42 Q43 32 52 28" fill="none" stroke="#BBF7D0" stroke-width="5" stroke-linecap="round"/>
        <!-- Mejillas -->
        <ellipse cx="37" cy="68" rx="6" ry="3.4" fill="#FB7185" opacity="0.65"/>
        <ellipse cx="83" cy="68" rx="6" ry="3.4" fill="#FB7185" opacity="0.65"/>
        ${eyes}
        ${mouth}
      </svg>
    `;
  }

  /**
   * Colección de insignias desbloqueables para motivar a los niños
   */
  const BADGES = [
    { id: "sprout", icon: "🌱", name: "Semillita Eco" },
    { id: "sorter", icon: "♻️", name: "Súper Reciclador" },
    { id: "guardian", icon: "🌍", name: "Guardián Verde" },
    { id: "star", icon: "🌟", name: "Estrella del Planeta" },
    { id: "tree", icon: "🌳", name: "Amigo del Bosque" },
    { id: "rainbow", icon: "🌈", name: "Eco-Campeón" }
  ];

  return {
    CATEGORIES,
    BADGES,
    getMascotSVG
  };
})();
