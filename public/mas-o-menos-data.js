// Temas de "¿Más o menos?". Cada elemento: [nombre, emoji, valor].
// Se comparan cosas parecidas para que cueste, pero con una diferencia mínima, porque muchos valores son aproximados:
//   ratio: una vale al menos X veces la otra · gap: diferencia mínima en años.
// `lower: true` = gana el valor más bajo.
const TOPICS = [
  {
    id: 'cantidades', name: '¿De qué hay más?', emoji: '🔢', question: '¿De qué hay más?', unit: '', ratio: 1.1,
    items: [
      ['Huesos de un adulto', '🦴', 206], ['Países en la ONU', '🌐', 193], ['Horas en una semana', '🕐', 168], ['Pokémon de la primera generación', '⚡', 151],
      ['Elementos de la tabla periódica', '🧪', 118], ['Dálmatas de la película', '🐶', 101], ['Minutos de un partido de fútbol', '⚽', 90], ['Teclas de un piano', '🎹', 88],
      ['Casillas del ajedrez', '♟️', 64], ['Casillas de la oca', '🪿', 63], ['Cartas de la baraja de póker', '🃏', 52], ['Semanas en un año', '📅', 52], ['Provincias de España', '🇪🇸', 50],
      ['Cuerdas de un arpa', '🪕', 47], ['Dientes de un perro adulto', '🐕', 42], ['Casillas del Monopoly', '🎩', 40], ['Dientes de un adulto', '🦷', 32], ['Piezas de ajedrez (todas)', '♞', 32],
      ['Fichas de dominó', '🁫', 28], ['Letras del abecedario español', '🔤', 27], ['Países de la Unión Europea', '🇪🇺', 27], ['Futbolistas en el campo', '🏟️', 22], ['Dientes de leche de un niño', '👶', 20],
      ['Hoyos de un campo de golf', '⛳', 18], ['Comunidades autónomas', '🗺️', 17], ['Rayas de la bandera de EE. UU.', '🇺🇸', 13], ['Estrellas de la bandera europea', '⭐', 12],
      ['Jugadores de baloncesto en la pista', '🏀', 10], ['Patas de una araña', '🕷️', 8], ['Libros de Harry Potter', '📚', 7], ['Cuerdas de una guitarra', '🎸', 6], ['Anillos olímpicos', '🏅', 5], ['Corazones de un pulpo', '🐙', 3]
    ]
  },
  {
    id: 'peso', name: 'Peso', emoji: '🐘', question: '¿Qué pesa más?', unit: 'kg', ratio: 1.5,
    items: [
      ['Avión jumbo vacío', '✈️', 180000], ['Ballena azul', '🐋', 140000], ['Locomotora de tren', '🚂', 85000], ['Tanque', '🪖', 60000], ['Camión tráiler cargado', '🚛', 40000], ['Ballena jorobada', '🐳', 30000],
      ['Autobús urbano', '🚌', 12000], ['T. rex', '🦖', 8000], ['Elefante africano', '🐘', 6000], ['Orca', '🐬', 4500], ['Rinoceronte', '🦏', 2300], ['Furgoneta', '🚐', 2000], ['Hipopótamo', '🦛', 1600],
      ['Coche', '🚗', 1400], ['Jirafa', '🦒', 1000], ['Tiburón blanco', '🦈', 1000], ['Coche de Fórmula 1', '🏎️', 790], ['Vaca', '🐄', 650], ['Caballo', '🐎', 500], ['Oso polar', '🐻‍❄️', 450], ['Piano de cola', '🎹', 450],
      ['Tigre', '🐅', 200], ['León', '🦁', 190], ['Moto', '🏍️', 180], ['Gorila', '🦍', 160], ['Avestruz', '🪶', 120], ['Oso panda', '🐼', 110], ['Lavadora', '🧺', 70], ['Lobo', '🐺', 40], ['Pingüino emperador', '🐧', 30],
      ['Bicicleta', '🚲', 13], ['Bola de bolos', '🎳', 6], ['Gato', '🐈', 4.5], ['Bebé recién nacido', '👶', 3.3], ['Gallina', '🐔', 2.5], ['Cerebro humano', '🧠', 1.4], ['Litro de leche', '🥛', 1.03], ['Erizo', '🦔', 0.8],
      ['Balón de baloncesto', '🏀', 0.6], ['Balón de fútbol', '⚽', 0.43], ['Ardilla roja', '🐿️', 0.3], ['Teléfono móvil', '📱', 0.19], ['Hámster', '🐹', 0.12], ['Huevo de gallina', '🥚', 0.06], ['Pelota de golf', '⛳', 0.046],
      ['Ratón', '🐁', 0.02], ['Moneda de 2 euros', '🪙', 0.0085], ['Moneda de 1 euro', '💶', 0.0075], ['Colibrí', '🐦', 0.004], ['Pelota de ping-pong', '🏓', 0.0027]
    ]
  },
  {
    id: 'velocidad', name: 'Velocidad', emoji: '🏎️', question: '¿Qué va más rápido?', unit: 'km/h', ratio: 1.25,
    items: [
      ['El Concorde', '🛫', 2180], ['Avión de combate', '🛩️', 1900], ['La Tierra al girar (ecuador)', '🌍', 1670], ['El sonido', '🔊', 1235], ['Avión de pasajeros', '✈️', 900],
      ['Tren de Shanghái (levitación)', '🚝', 430], ['Coche de Fórmula 1', '🏎️', 350], ['Halcón en picado', '🦅', 320], ['Tren AVE', '🚄', 300], ['Helicóptero', '🚁', 250], ['Saque de un tenista', '🎾', 210], ['Paracaidista en caída libre', '🪂', 200],
      ['Shambhala (PortAventura)', '🎢', 134], ['Coche en autopista', '🚗', 120], ['Guepardo', '🐆', 105], ['Avestruz', '🪶', 70], ['Caballo al galope', '🐎', 65], ['Canguro', '🦘', 60], ['Oso', '🐻', 50], ['Delfín', '🐬', 50],
      ['Gato corriendo', '🐈', 48], ['Usain Bolt', '🏃', 44], ['Hipopótamo en tierra', '🦛', 30], ['Patinete eléctrico', '🛴', 25], ['Ganador de un maratón', '🥇', 21], ['Bici por ciudad', '🚲', 18], ['Cerdo', '🐖', 17], ['Gallina', '🐔', 14],
      ['Persona haciendo footing', '👟', 10], ['Nadador olímpico', '🏊', 8], ['Persona andando', '🚶', 5]
    ]
  },
  {
    id: 'altura', name: 'Altura', emoji: '🗼', question: '¿Qué es más alto?', unit: 'm', ratio: 1.2,
    items: [
      ['Everest', '🏔️', 8849], ['Aconcagua', '🏔️', 6961], ['Kilimanjaro', '🌋', 5895], ['Mont Blanc', '⛰️', 4806], ['Monte Fuji', '🗻', 3776], ['Teide', '🌋', 3715], ['Mulhacén', '⛰️', 3479], ['Aneto', '⛰️', 3404],
      ['Vesubio', '🌋', 1281], ['Montserrat', '⛰️', 1236], ['Salto Ángel (cascada)', '💦', 979], ['Burj Khalifa (Dubái)', '🏙️', 828], ['Tibidabo', '🎡', 512], ['Empire State', '🏢', 443], ['Torre Eiffel', '🗼', 330], ['Torre de Collserola', '📡', 288],
      ['Sagrada Familia', '⛪', 172], ['Gran Pirámide de Egipto', '🔺', 139], ['London Eye (noria)', '🎡', 135], ['La secuoya más alta', '🌲', 116], ['Cohete Saturno V', '🚀', 110], ['Big Ben', '🕰️', 96], ['Estatua de la Libertad', '🗽', 93],
      ['Shambhala (PortAventura)', '🎢', 76], ['Torre de Pisa', '🏛️', 57], ['Cataratas del Niágara', '🌊', 51], ['Coliseo de Roma', '🏟️', 48], ['Cristo Redentor de Río', '✝️', 38], ['Acueducto de Segovia', '🌉', 28],
      ['Jirafa', '🦒', 5], ['Autobús de dos pisos', '🚌', 4.4], ['Elefante africano', '🐘', 3.2], ['Canasta de baloncesto', '🏀', 3.05], ['El hombre más alto de la historia', '🧍', 2.72], ['Portería de fútbol', '🥅', 2.44],
      ['Puerta de casa', '🚪', 2.03], ['Messi', '🐐', 1.7], ['Pingüino emperador', '🐧', 1.15], ['Red de tenis', '🎾', 0.91], ['Mesa de comedor', '🍽️', 0.75]
    ]
  },
  {
    id: 'vida', name: 'Años de vida', emoji: '🐢', question: '¿Quién vive más años?', unit: 'años', ratio: 1.3,
    items: [
      ['Tiburón de Groenlandia', '🦈', 270], ['Ballena boreal', '🐋', 200], ['Tortuga gigante', '🐢', 120], ['Persona', '🧑', 83], ['Cocodrilo', '🐊', 70], ['Elefante', '🐘', 65], ['Loro gris', '🦜', 50], ['Chimpancé', '🐒', 40], ['Delfín', '🐬', 40],
      ['Caballo', '🐎', 28], ['Jirafa', '🦒', 25], ['Oso', '🐻', 25], ['Vaca', '🐄', 20], ['Gato', '🐈', 15], ['León', '🦁', 13], ['Perro', '🐕', 12], ['Conejo', '🐇', 9], ['Gallina', '🐔', 7], ['Cobaya', '🐹', 6], ['Abeja reina', '🐝', 4], ['Hámster', '🐹', 2.5]
    ]
  },
  {
    id: 'habitantes', name: 'Habitantes', emoji: '👥', question: '¿Qué país tiene más habitantes?', unit: 'millones', ratio: 1.2,
    items: [
      ['Estados Unidos', '🇺🇸', 340], ['Indonesia', '🇮🇩', 283], ['Brasil', '🇧🇷', 212], ['Rusia', '🇷🇺', 144], ['México', '🇲🇽', 130], ['Japón', '🇯🇵', 124], ['Egipto', '🇪🇬', 116], ['Turquía', '🇹🇷', 86], ['Alemania', '🇩🇪', 84],
      ['Reino Unido', '🇬🇧', 69], ['Francia', '🇫🇷', 68], ['Italia', '🇮🇹', 59], ['Colombia', '🇨🇴', 53], ['Corea del Sur', '🇰🇷', 52], ['España', '🇪🇸', 49], ['Argentina', '🇦🇷', 46], ['Canadá', '🇨🇦', 41], ['Marruecos', '🇲🇦', 37], ['Polonia', '🇵🇱', 37],
      ['Perú', '🇵🇪', 34], ['Australia', '🇦🇺', 27], ['Chile', '🇨🇱', 20], ['Países Bajos', '🇳🇱', 18], ['Bélgica', '🇧🇪', 11.8], ['Portugal', '🇵🇹', 10.7], ['Suecia', '🇸🇪', 10.6], ['Grecia', '🇬🇷', 10.4], ['Suiza', '🇨🇭', 9],
      ['Dinamarca', '🇩🇰', 6], ['Noruega', '🇳🇴', 5.6], ['Irlanda', '🇮🇪', 5.4], ['Croacia', '🇭🇷', 3.9], ['Uruguay', '🇺🇾', 3.4]
    ]
  },
  {
    id: 'tamano', name: 'Tamaño de países', emoji: '🗺️', question: '¿Qué país es más grande?', unit: 'km²', ratio: 1.2,
    items: [
      ['Rusia', '🇷🇺', 17100000], ['Canadá', '🇨🇦', 9985000], ['China', '🇨🇳', 9600000], ['Brasil', '🇧🇷', 8510000], ['Australia', '🇦🇺', 7690000], ['India', '🇮🇳', 3290000], ['Argentina', '🇦🇷', 2780000], ['Argelia', '🇩🇿', 2380000],
      ['México', '🇲🇽', 1960000], ['Indonesia', '🇮🇩', 1900000], ['Perú', '🇵🇪', 1285000], ['Colombia', '🇨🇴', 1140000], ['Egipto', '🇪🇬', 1000000], ['Turquía', '🇹🇷', 784000], ['Chile', '🇨🇱', 756000], ['España', '🇪🇸', 506000],
      ['Suecia', '🇸🇪', 450000], ['Japón', '🇯🇵', 378000], ['Alemania', '🇩🇪', 357000], ['Polonia', '🇵🇱', 313000], ['Italia', '🇮🇹', 301000], ['Nueva Zelanda', '🇳🇿', 268000], ['Reino Unido', '🇬🇧', 244000],
      ['Grecia', '🇬🇷', 132000], ['Cuba', '🇨🇺', 110000], ['Islandia', '🇮🇸', 103000], ['Portugal', '🇵🇹', 92000], ['Irlanda', '🇮🇪', 70000], ['Croacia', '🇭🇷', 56600], ['Países Bajos', '🇳🇱', 41900], ['Suiza', '🇨🇭', 41300], ['Bélgica', '🇧🇪', 30700]
    ]
  },
  {
    id: 'antiguo', name: '¿Qué fue antes?', emoji: '⏳', question: '¿Qué fue antes?', unit: 'año', lower: true, gap: 3,
    items: [
      ['El teléfono', '☎️', 1876], ['La bombilla de Edison', '💡', 1879], ['La Coca-Cola', '🥤', 1886], ['La Torre Eiffel', '🗼', 1889], ['El cine', '🎞️', 1895], ['Se funda el Barça', '🔵', 1899], ['Primer vuelo en avión', '🛩️', 1903], ['El Titanic se hunde', '🚢', 1912],
      ['Mickey Mouse', '🐭', 1928], ['Primer Mundial de fútbol', '🏆', 1930], ['King Kong (película)', '🦍', 1933], ['El Monopoly', '🎩', 1935], ['Blancanieves (película)', '🍎', 1937], ['Batman', '🦇', 1939], ['El principito', '🤴', 1943],
      ['Disneyland abre', '🏰', 1955], ['El Chupa Chups', '🍭', 1958], ['La muñeca Barbie', '👛', 1959], ['Primera persona en el espacio', '👨‍🚀', 1961], ['Spider-Man (cómic)', '🕷️', 1962], ['Mary Poppins (película)', '☂️', 1964], ['El hombre llega a la Luna', '🌕', 1969],
      ['Primera llamada con móvil', '📞', 1973], ['Star Wars (primera película)', '⚔️', 1977], ['Grease (película)', '🕺', 1978], ['Pac-Man', '👻', 1980], ['E.T. (película)', '👽', 1982], ['El Tetris', '🧱', 1984], ['Super Mario Bros.', '🍄', 1985],
      ['Los Simpson', '🍩', 1989], ['Game Boy', '🎮', 1989], ['Los Juegos de Barcelona', '🏅', 1992], ['Jurassic Park (película)', '🦖', 1993], ['El rey león (película)', '🦁', 1994], ['PlayStation', '🕹️', 1994], ['Toy Story', '🤠', 1995], ['Pokémon', '⚡', 1996],
      ['Titanic (película)', '💔', 1997], ['Google', '🔎', 1998], ['Bob Esponja', '🧽', 1999], ['Shrek', '👹', 2001], ['Harry Potter (primera película)', '🪄', 2001], ['Las monedas de euro', '🪙', 2002], ['Buscando a Nemo', '🐠', 2003], ['Facebook', '👍', 2004], ['YouTube', '▶️', 2005],
      ['El iPhone', '📱', 2007], ['WhatsApp', '💬', 2009], ['España gana el Mundial', '🇪🇸', 2010], ['Instagram', '📷', 2010], ['Minecraft (versión completa)', '⛏️', 2011], ['Frozen', '❄️', 2013], ['Stranger Things', '🔦', 2016], ['Pokémon GO', '📍', 2016],
      ['Nintendo Switch', '🎮', 2017], ['Fortnite', '🪂', 2017], ['Among Us', '🧑‍🚀', 2018], ['Barbie (película)', '💗', 2023]
    ]
  }
];

// Tres niveles: cuanto más alto, más igualadas están las dos cosas.
const LEVELS = [{ ratio: 2.2, gap: 25 }, { ratio: 1.7, gap: 14 }, { ratio: 1.35, gap: 8 }];

function comparable(topic, a, b, level) {
  const [low, high] = [Math.min(a[2], b[2]), Math.max(a[2], b[2])];
  if (topic.gap) return high - low >= topic.gap && high - low <= LEVELS[level].gap;
  // El margen evita que 1,2 deje de ser 1,2 por los decimales.
  return high / low >= topic.ratio - 1e-9 && high / low <= topic.ratio * LEVELS[level].ratio;
}

if (typeof module !== 'undefined') module.exports = { TOPICS, LEVELS, comparable };
