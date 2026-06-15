export interface Player {
  name: string;
  originalRank?: number;
  currentBid: number;
  position: 'FW' | 'MF' | 'DF' | 'GK';
  stats: {
    speed: number;
    shooting: number;
    dribbling: number;
    passing: number;
    defense: number;
    physical: number;
  };
  specialAbilities: string[];
  description: string;
  isMaster?: boolean;
  avatarText: string;
}

export interface Team {
  id: string;
  name: string;
  country: string;
  colorClass: 'bm' | 'mc' | 'ub' | 'fcb' | 'pxg';
  accentColor: string;
  glowColor: string;
  textColor: string;
  masterStriker: string;
  playstyle: string;
  description: string;
  logoUrl: string;
  bannerGradient: string;
  players: Player[];
}

export const teamsData: Team[] = [
  {
    id: "bastard-munchen",
    name: "Bastard München",
    country: "Alemania",
    colorClass: "bm",
    accentColor: "#ff0055",
    glowColor: "rgba(255, 0, 85, 0.4)",
    textColor: "text-team-bm-red",
    masterStriker: "Noel Noa",
    playstyle: "Racionalidad y Eficiencia Clínica",
    description: "El gigante alemán que prioriza la lógica fría, la eficiencia numérica y el juego estructurado. Un equipo disciplinado donde cada movimiento es fríamente calculado y optimizado para la victoria.",
    logoUrl: "/logos/bastard_munchen.png",
    bannerGradient: "from-red-950/70 via-black/80 to-amber-950/30",
    players: [
      {
        name: "Noel Noa",
        currentBid: 0,
        position: "FW",
        isMaster: true,
        stats: { speed: 99, shooting: 99, dribbling: 99, passing: 99, defense: 99, physical: 99 },
        specialAbilities: ["Ambidextrismo Perfecto", "Física Lógica Máxima", "Egoísmo Clínico"],
        description: "El mejor delantero del mundo y Master Striker de Alemania. Es un atleta perfecto cuya filosofía radica en la eficiencia implacable y el análisis lógico absoluto.",
        avatarText: "NN"
      },
      {
        name: "Michael Kaiser",
        currentBid: 400000000,
        position: "FW",
        stats: { speed: 91, shooting: 98, dribbling: 86, passing: 81, defense: 74, physical: 83 },
        specialAbilities: ["Kaiser Impact", "Metavisión", "Egoísmo Depredador"],
        description: "El 'As' original de Bastard München y miembro de la Nueva Generación de los 11 mundiales. Posee el tiro más rápido del mundo, superando incluso a Noel Noa en velocidad de disparo.",
        avatarText: "MK"
      },
      {
        name: "Yoichi Isagi",
        currentBid: 250000000,
        position: "FW",
        stats: { speed: 78, shooting: 84, dribbling: 77, passing: 82, defense: 76, physical: 78 },
        specialAbilities: ["Metavisión de Campo Completo", "Double Gun" , "Tiro Directo Perfecto (Direct Shoot)", "Egoísmo Egocéntrico"],
        description: "El cerebro y catalizador del nuevo Bastard München. Capaz de 'leer el futuro' del campo, se posiciona para devorar las jugadas de los demás y rematar al arco con precisión mortal.",
        avatarText: "YI"
      },
      {
        name: "Rensuke Kunigami",
        currentBid: 66000000,
        position: "FW",
        stats: { speed: 85, shooting: 95, dribbling: 71, passing: 68, defense: 70, physical: 95 },
        specialAbilities: ["Tiro de Larga Distancia con la Zurda", "Cuerpo Físico Heroico (Wild Card)", "Fuerza Cínica"],
        description: "Resucitado a través del proyecto Wild Card para emular la estructura de Noel Noa. Su potencia física y su zurdazo son imparables en distancias medias.",
        avatarText: "RK"
      },
      {
        name: "Yo Hiori",
        currentBid: 39000000,
        position: "MF",
        stats: { speed: 80, shooting: 72, dribbling: 84, passing: 92, defense: 75, physical: 72 },
        specialAbilities: ["Pases de Precisión Quirúrgica", "Metavisión", "Flow Libre de Pensamiento"],
        description: "El metrónomo del mediocampo. Capaz de conectar pases a alta velocidad con una precisión de milímetros. Comparte la misma visión espacial que Isagi.",
        avatarText: "YH"
      },
      {
        name: "Ranze Kurona",
        currentBid: 35000000,
        position: "DF",
        stats: { speed: 90, shooting: 68, dribbling: 82, passing: 79, defense: 73, physical: 74 },
        specialAbilities: ["Planeta Kurona (Giro Rápido)", "Juego de Pared de Alta Velocidad"],
        description: "El socio por excelencia de Isagi. Utiliza su increíble velocidad de giro y pases cortos rápidos para romper las líneas defensivas en un abrir y cerrar de ojos.",
        avatarText: "RK"
      },
      {
        name: "Kenyu Yukimiya",
        currentBid: 42000000,
        position: "DF",
        stats: { speed: 89, shooting: 83, dribbling: 91, passing: 75, defense: 70, physical: 82 },
        specialAbilities: ["Dribbling Callejero de Corte", "Tiro de la Espada del Emperador (Gyro Shot)"],
        description: "Especialista en duelos 1v1. Su estilo de regate callejero desestabiliza a cualquier defensor, complementado con tiros con efecto descendente sumamente peligrosos.",
        avatarText: "KY"
      },
      {
        name: "Gin Gagamaru",
        currentBid: 50000000,
        position: "GK",
        stats: { speed: 84, shooting: 60, dribbling: 50, passing: 62, defense: 89, physical: 90 },
        specialAbilities: ["Reacción Salvaje Felina", "Parada Acrobática de Resorte"],
        description: "El portero estrella del proyecto Blue Lock. Su flexibilidad y reflejos felinos le permiten atajar balones imposibles en situaciones límite.",
        avatarText: "GG"
      }
    ]
  },
  {
    id: "manshine-city",
    name: "Manshine City",
    country: "Inglaterra",
    colorClass: "mc",
    accentColor: "#00aaff",
    glowColor: "rgba(0, 170, 255, 0.4)",
    textColor: "text-team-mc-blue",
    masterStriker: "Chris Prince",
    playstyle: "Revolución Física y Velocidad Directa",
    description: "El gigante inglés centrado en el desarrollo físico extremo, el entrenamiento científico personalizado y el juego dinámico y de alta velocidad por las bandas.",
    logoUrl: "/logos/manshine_city.png",
    bannerGradient: "from-sky-950/70 via-black/80 to-slate-900/40",
    players: [
      {
        name: "Chris Prince",
        currentBid: 0,
        position: "FW",
        isMaster: true,
        stats: { speed: 99, shooting: 99, dribbling: 98, passing: 95, defense: 95, physical: 99 },
        specialAbilities: ["Cuerpo Perfecto Definitivo", "Tiro Libre Sin Rotación (Knuckle Shoot)"],
        description: "El Master Striker de Manshine y el rival directo de Noel Noa. Su físico es perfecto, esculpido mediante un riguroso análisis científico.",
        avatarText: "CP"
      },
      {
        name: "Seishiro Nagi",
        currentBid: 24000000,
        position: "FW",
        stats: { speed: 82, shooting: 92, dribbling: 87, passing: 81, defense: 62, physical: 84 },
        specialAbilities: ["Recepción de Balón Divina", "Tiro de Volea de Giro Libre", "Creatividad Milagrosa"],
        description: "Un genio natural del fútbol. Su control de balón aéreo supera las leyes de la física, logrando recepciones perfectas y tiros acrobáticos que descolocan a toda la defensa.",
        avatarText: "SN"
      },
      {
        name: "Hyoma Chigiri",
        currentBid: 90000000,
        position: "FW",
        stats: { speed: 98, shooting: 88, dribbling: 87, passing: 78, defense: 69, physical: 76 },
        specialAbilities: ["Velocidad Súper Sónica (44G)", "Zona de Tiro de Oro", "Dribbling de Desmarque Rápido"],
        description: "La 'Pantera' de Blue Lock. Su velocidad pura es inigualable; corre por la banda izquierda y corta hacia el área para disparar a su rincón de oro con un ángulo perfecto.",
        avatarText: "HC"
      },
      {
        name: "Reo Mikage",
        currentBid: 50000000,
        position: "MF",
        stats: { speed: 82, shooting: 81, dribbling: 83, passing: 86, defense: 81, physical: 82 },
        specialAbilities: ["Copia del 99% (Habilidades)", "Metavisión Camaleónica", "Juego Multiuso de Alto Nivel"],
        description: "El camaleón del campo. Al poseer estadísticas sumamente equilibradas, es capaz de copiar casi cualquier técnica física y táctica que ve al 99% de efectividad.",
        avatarText: "RM"
      }
    ]
  },
  {
    id: "ubers",
    name: "Ubers",
    country: "Italia",
    colorClass: "ub",
    accentColor: "#c5a059",
    glowColor: "rgba(197, 160, 89, 0.4)",
    textColor: "text-team-ub-gold",
    masterStriker: "Marc Snuffy",
    playstyle: "Defensa Estratégica y Tácticas de Tablero",
    description: "El club italiano de la disciplina táctica y el juego colectivo. Ubers funciona como un reloj suizo donde cada jugador ejecuta un plan estratégico diseñado para neutralizar al rival.",
    logoUrl: "/logos/ubers.png",
    bannerGradient: "from-amber-950/40 via-black/90 to-stone-900/60",
    players: [
      {
        name: "Marc Snuffy",
        currentBid: 0,
        position: "FW",
        isMaster: true,
        stats: { speed: 95, shooting: 96, dribbling: 97, passing: 98, defense: 97, physical: 98 },
        specialAbilities: ["Diseñador Táctico Universal", "Liderazgo y Coordinación Perfecta"],
        description: "El Master Striker de Ubers y un estratega legendario. Considera el fútbol como un trabajo formal y se dedica a armar planes infalibles para cada situación.",
        avatarText: "MS"
      },
      {
        name: "Shohei Barou",
        currentBid: 150000000,
        position: "FW",
        stats: { speed: 81, shooting: 96, dribbling: 89, passing: 66, defense: 68, physical: 95 },
        specialAbilities: ["Corte y Disparo de 29 Metros", "Egoísmo Salvaje", "Presión Física Feroz"],
        description: "El 'Rey' de la cancha. Ubers construyó sus estrategias de ataque alrededor de su letal disparo de media distancia. Su juego agresivo devora las jugadas colectivas.",
        avatarText: "SB"
      },
      {
        name: "Don Lorenzo",
        currentBid: 280000000,
        position: "DF",
        stats: { speed: 86, shooting: 70, dribbling: 90, passing: 83, defense: 96, physical: 89 },
        specialAbilities: ["Marca Personal Pegajosa", "Dribbling Zombie Impredecible", "Ace de la Next-Gen-11"],
        description: "Llamado el 'Comedor de Aces'. Uno de los 11 mejores jugadores jóvenes del mundo, especialista en anular por completo al goleador rival con una marca física implacable.",
        avatarText: "DL"
      },
      {
        name: "Oliver Aiku",
        currentBid: 6000000,
        position: "DF",
        stats: { speed: 84, shooting: 72, dribbling: 73, passing: 79, defense: 94, physical: 91 },
        specialAbilities: ["Metavisión Defensiva Completa", "Comando de Bloqueo de Espacio"],
        description: "El capitán defensivo. Su lectura espacial combinada con un físico imponente le permite predecir los ataques rivales y despejar balones aéreos con total autoridad.",
        avatarText: "OA"
      },
      {
        name: "Ikki Niko",
        currentBid: 37000000,
        position: "DF",
        stats: { speed: 73, shooting: 68, dribbling: 71, passing: 85, defense: 86, physical: 72 },
        specialAbilities: ["Metavisión Analítica", "Anticipación e Intercepción Limpia"],
        description: "Un estratega defensivo precoz. Usa sus 'ojos' de metavisión para anticiparse a los pases del adversario, robando balones sin necesidad de chocar físicamente.",
        avatarText: "IN"
      }
    ]
  },
  {
    id: "fc-barcha",
    name: "FC Barcha",
    country: "España",
    colorClass: "fcb",
    accentColor: "#ffcc00",
    glowColor: "rgba(255, 204, 0, 0.4)",
    textColor: "text-team-fcb-yellow",
    masterStriker: "Lavinho",
    playstyle: "Juego Bonito y Libertad Creativa",
    description: "El club español donde el fútbol se vive como un arte. FC Barcha fomenta el regate vistoso, la creatividad espontánea y el juego libre sin ataduras tácticas rígidas.",
    logoUrl: "/logos/fc_barcha.png",
    bannerGradient: "from-blue-950/60 via-black/85 to-red-950/40",
    players: [
      {
        name: "Lavinho",
        currentBid: 0,
        position: "FW",
        isMaster: true,
        stats: { speed: 96, shooting: 95, dribbling: 99, passing: 94, defense: 90, physical: 92 },
        specialAbilities: ["Danza del Dios de la Mariposa", "Regate Estilo Libre Absoluto"],
        description: "El Master Striker de Barcha. Un virtuoso del regate que desafía a la física con movimientos felinos, considerando al fútbol como un escenario para expresarse libremente.",
        avatarText: "LA"
      },
      {
        name: "Meguru Bachira",
        currentBid: 100000000,
        position: "FW",
        stats: { speed: 86, shooting: 82, dribbling: 98, passing: 88, defense: 66, physical: 74 },
        specialAbilities: ["Dribbling de Monstruo Egoísta", "Pases Creativos Acrobáticos", "Flow de Trance Creativo"],
        description: "El artista supremo de Blue Lock. Su regate imaginativo e impredecible desarma defensas enteras. Juega guiado por su 'monstruo' interno de la creatividad.",
        avatarText: "MB"
      },
      {
        name: "Eita Otoya",
        currentBid: 63000000,
        position: "FW",
        stats: { speed: 90, shooting: 80, dribbling: 79, passing: 76, defense: 68, physical: 75 },
        specialAbilities: ["Dribbling de Ninja (Sin Balón)", "Ataque en la Sombra del Punto Ciego"],
        description: "Un delantero sigiloso. Se desmarca moviéndose en el punto ciego de los defensores como si fuera un ninja, apareciendo de la nada para marcar goles sencillos.",
        avatarText: "EO"
      }
    ]
  },
  {
    id: "paris-x-gen",
    name: "Paris X Gen",
    country: "Francia",
    colorClass: "pxg",
    accentColor: "#ff1493",
    glowColor: "rgba(255, 20, 147, 0.4)",
    textColor: "text-team-pxg-pink",
    masterStriker: "Julian Loki",
    playstyle: "Hiper-Individualismo y Transición Explosiva",
    description: "El club francés multimillonario que reúne a los mejores talentos jóvenes. Su estilo es directo, dinámico, apoyándose en la velocidad explosiva y el poderío individual absoluto.",
    logoUrl: "/logos/pxg.png",
    bannerGradient: "from-purple-950/70 via-black/85 to-pink-950/30",
    players: [
      {
        name: "Julian Loki",
        currentBid: 0,
        position: "FW",
        isMaster: true,
        stats: { speed: 100, shooting: 96, dribbling: 97, passing: 93, defense: 91, physical: 95 },
        specialAbilities: ["Velocidad de Dios (Godspeed)", "Aceleración Súbita Imparable"],
        description: "El Master Striker de PXG y una joven superestrella de la selección nacional de Francia. Corre a velocidades que anulan cualquier táctica.",
        avatarText: "JL"
      },
      {
        name: "Rin Itoshi",
        currentBid: 240000000,
        position: "FW",
        stats: { speed: 85, shooting: 94, dribbling: 89, passing: 87, defense: 77, physical: 82 },
        specialAbilities: ["Tiro con Efecto de Alta Precisión", "Destrucción Hermosa (Flow)", "Metavisión Marionetista"],
        description: "El jugador número 1 original de Blue Lock. Su estilo de juego combina una precisión matemática en el tiro con una capacidad para manipular y destruir los talentos rivales.",
        avatarText: "RI"
      },
      {
        name: "Ryusei Shidou",
        currentBid: 160000000,
        position: "FW",
        stats: { speed: 88, shooting: 95, dribbling: 80, passing: 72, defense: 66, physical: 92 },
        specialAbilities: ["Tiro de Volea Acrobática de 180°", "Instinto Animal de la Zona de Castigo"],
        description: "Un goleador salvaje. Capaz de rematar cualquier centro de volea o chilena sin importar el ángulo o la presión de la defensa, siempre que esté dentro del área.",
        avatarText: "RS"
      },
      {
        name: "Tabito Karasu",
        currentBid: 50000000,
        position: "MF",
        stats: { speed: 81, shooting: 76, dribbling: 87, passing: 85, defense: 79, physical: 84 },
        specialAbilities: ["Análisis del Eslabón Débil", "Fijación Física con Manos", "Retención de Balón"],
        description: "El mediocampista defensivo y distribuidor de juego de PXG. Identifica rápidamente el punto más débil del rival y lo presiona hasta provocar el error.",
        avatarText: "TK"
      },
      {
        name: "Aoshi Tokimitsu",
        currentBid: 19000000,
        position: "DF",
        stats: { speed: 82, shooting: 70, dribbling: 72, passing: 70, defense: 81, physical: 97 },
        specialAbilities: ["Fuerza Muscular de Supertanque", "Modo Ansiedad Hiperactiva"],
        description: "Un jugador extremadamente inseguro pero con un físico sobrehumano. En momentos de pánico, libera una fuerza de embestida que detiene a cualquier delantero.",
        avatarText: "AT"
      },
      {
        name: "Zantetsu Tsurugi",
        currentBid: 23000000,
        position: "DF",
        stats: { speed: 93, shooting: 82, dribbling: 76, passing: 71, defense: 73, physical: 81 },
        specialAbilities: ["Aceleración Explosiva en Espacios Cortos", "Disparo de 45° con la Zurda"],
        description: "Velocista temible por la banda derecha. Aunque distraído intelectualmente, su aceleración inicial es devastadora, culminando en tiros diagonales letales.",
        avatarText: "ZT"
      }
    ]
  }
];
