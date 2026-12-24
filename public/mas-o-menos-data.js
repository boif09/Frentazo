// Temas de "¿Más o menos?". Los valores son aproximados: por eso solo se comparan cosas cuya diferencia
// es clara (`ratio`: una vale al menos X veces la otra; `gap`: diferencia mínima en años).
// `lower: true` = gana el valor más bajo.
const TOPICS = [
  {
    id: 'peso', name: 'Peso', emoji: '🐘', question: '¿Qué pesa más?', unit: 'kg', ratio: 1.6,
    items: [
      ['Ballena azul', '🐋', 140000], ['Elefante africano', '🐘', 6000], ['Orca', '🐳', 4500], ['Rinoceronte', '🦏', 2300], ['Hipopótamo', '🦛', 1600],
      ['Jirafa', '🦒', 1000], ['Tiburón blanco', '🦈', 1000], ['Vaca', '🐄', 650], ['Caballo', '🐎', 500], ['Oso polar', '🐻‍❄️', 450], ['Tigre', '🐅', 200],
      ['León', '🦁', 190], ['Gorila', '🦍', 160], ['Avestruz', '🪶', 120], ['Oso panda', '🐼', 110], ['Lobo', '🐺', 40], ['Pingüino emperador', '🐧', 30],
      ['Gato', '🐈', 4.5], ['Gallina', '🐔', 2.5], ['Ratón', '🐁', 0.02], ['Avión jumbo vacío', '✈️', 180000], ['Autobús urbano', '🚌', 12000],
      ['Coche', '🚗', 1400], ['Moto', '🏍️', 180], ['Piano de cola', '🎹', 450], ['Lavadora', '🧺', 70], ['Bicicleta', '🚲', 13],
      ['Balón de fútbol', '⚽', 0.43], ['Pelota de tenis', '🎾', 0.058], ['Teléfono móvil', '📱', 0.19], ['Sandía', '🍉', 6], ['Bola de bolos', '🎳', 6]
    ]
  },
  {
    id: 'velocidad', name: 'Velocidad', emoji: '🏎️', question: '¿Qué va más rápido?', unit: 'km/h', ratio: 1.35,
    items: [
      ['Guepardo', '🐆', 105], ['Avestruz', '🪶', 70], ['Caballo al galope', '🐎', 65], ['Gato corriendo', '🐈', 48], ['Usain Bolt', '🏃', 44], ['Persona andando', '🚶', 5],
      ['Tortuga de tierra', '🐢', 0.4], ['Caracol', '🐌', 0.03], ['Halcón en picado', '🦅', 320], ['Delfín', '🐬', 50], ['Tren AVE', '🚄', 300],
      ['Avión de pasajeros', '✈️', 900], ['Coche de Fórmula 1', '🏎️', 350], ['Coche en autopista', '🚗', 120], ['Bici por ciudad', '🚲', 18],
      ['Patinete eléctrico', '🛴', 25], ['El sonido', '🔊', 1235], ['Estación Espacial', '🛰️', 28000], ['La Tierra alrededor del Sol', '🌍', 107000], ['La luz', '💡', 1080000000]
    ]
  },
  {
    id: 'altura', name: 'Altura', emoji: '🗼', question: '¿Qué es más alto?', unit: 'm', ratio: 1.25,
    items: [
      ['Everest', '🏔️', 8849], ['Kilimanjaro', '🌋', 5895], ['Mont Blanc', '⛰️', 4806], ['Teide', '🌋', 3715], ['Montserrat', '⛰️', 1236], ['Tibidabo', '🎡', 512],
      ['Burj Khalifa (Dubái)', '🏙️', 828], ['Empire State', '🏢', 443], ['Torre Eiffel', '🗼', 330], ['Sagrada Familia', '⛪', 172], ['Gran Pirámide de Egipto', '🔺', 139],
      ['Big Ben', '🕰️', 96], ['Estatua de la Libertad', '🗽', 93], ['Torre de Pisa', '🏛️', 57], ['Coliseo de Roma', '🏟️', 48], ['Cristo Redentor de Río', '✝️', 38],
      ['Jirafa', '🦒', 5], ['Elefante africano', '🐘', 3.2], ['Canasta de baloncesto', '🏀', 3.05], ['Portería de fútbol', '🥅', 2.44], ['Mesa de comedor', '🍽️', 0.75]
    ]
  },
  {
    id: 'vida', name: 'Años de vida', emoji: '🐢', question: '¿Quién vive más años?', unit: 'años', ratio: 1.5,
    items: [
      ['Tiburón de Groenlandia', '🦈', 270], ['Ballena boreal', '🐋', 200], ['Tortuga gigante', '🐢', 120], ['Elefante', '🐘', 65], ['Cocodrilo', '🐊', 70],
      ['Chimpancé', '🐒', 40], ['Caballo', '🐎', 28], ['Vaca', '🐄', 20], ['Gato', '🐈', 15], ['León', '🦁', 13], ['Perro', '🐕', 12], ['Conejo', '🐇', 9],
      ['Hámster', '🐹', 2.5], ['Ratón', '🐁', 2], ['Abeja obrera en verano', '🐝', 0.12], ['Persona', '🧑', 80]
    ]
  },
  {
    id: 'habitantes', name: 'Habitantes', emoji: '👥', question: '¿Qué país tiene más habitantes?', unit: 'millones', ratio: 1.3,
    items: [
      ['India', '🇮🇳', 1450], ['Estados Unidos', '🇺🇸', 340], ['Brasil', '🇧🇷', 212], ['México', '🇲🇽', 130], ['Japón', '🇯🇵', 124], ['Egipto', '🇪🇬', 116], ['Alemania', '🇩🇪', 84],
      ['Francia', '🇫🇷', 68], ['Reino Unido', '🇬🇧', 69], ['Italia', '🇮🇹', 59], ['España', '🇪🇸', 49], ['Argentina', '🇦🇷', 46], ['Canadá', '🇨🇦', 41], ['Marruecos', '🇲🇦', 37],
      ['Australia', '🇦🇺', 27], ['Portugal', '🇵🇹', 10.7], ['Grecia', '🇬🇷', 10.4], ['Suiza', '🇨🇭', 9], ['Noruega', '🇳🇴', 5.6], ['Islandia', '🇮🇸', 0.39], ['Andorra', '🇦🇩', 0.08]
    ]
  },
  {
    id: 'tamano', name: 'Tamaño de países', emoji: '🗺️', question: '¿Qué país es más grande?', unit: 'km²', ratio: 1.3,
    items: [
      ['Rusia', '🇷🇺', 17100000], ['Canadá', '🇨🇦', 9985000], ['China', '🇨🇳', 9600000], ['Brasil', '🇧🇷', 8510000], ['Australia', '🇦🇺', 7690000], ['India', '🇮🇳', 3290000],
      ['Argentina', '🇦🇷', 2780000], ['México', '🇲🇽', 1960000], ['Egipto', '🇪🇬', 1000000], ['España', '🇪🇸', 506000], ['Japón', '🇯🇵', 378000], ['Alemania', '🇩🇪', 357000],
      ['Italia', '🇮🇹', 301000], ['Reino Unido', '🇬🇧', 244000], ['Grecia', '🇬🇷', 132000], ['Islandia', '🇮🇸', 103000], ['Portugal', '🇵🇹', 92000], ['Suiza', '🇨🇭', 41000], ['Andorra', '🇦🇩', 468]
    ]
  },
  {
    id: 'antiguo', name: '¿Qué fue antes?', emoji: '⏳', question: '¿Qué fue antes?', unit: 'año', lower: true, gap: 4,
    items: [
      ['Llegada de Colón a América', '⛵', 1492], ['El teléfono', '☎️', 1876], ['La bombilla de Edison', '💡', 1879], ['La Coca-Cola', '🥤', 1886], ['La Torre Eiffel', '🗼', 1889],
      ['El Titanic se hunde', '🚢', 1912], ['El Monopoly', '🎩', 1935], ['Blancanieves (película)', '🍎', 1937], ['Disneyland abre', '🏰', 1955], ['El ladrillo de LEGO', '🧱', 1958],
      ['Mary Poppins (película)', '☂️', 1964], ['El hombre llega a la Luna', '🌕', 1969], ['Star Wars (primera película)', '⚔️', 1977], ['Grease (película)', '🕺', 1978],
      ['Pac-Man', '👻', 1980], ['E.T. (película)', '👽', 1982], ['Super Mario Bros.', '🍄', 1985], ['Game Boy', '🎮', 1989], ['Los JJ. OO. de Barcelona', '🏅', 1992],
      ['Jurassic Park (película)', '🦖', 1993], ['El rey león (película)', '🦁', 1994], ['PlayStation', '🎮', 1994], ['Toy Story', '🤠', 1995], ['Pokémon', '⚡', 1996],
      ['Google', '🔎', 1998], ['Harry Potter (primera película)', '🪄', 2001], ['Facebook', '👍', 2004], ['YouTube', '▶️', 2005], ['El iPhone', '📱', 2007], ['WhatsApp', '💬', 2009],
      ['Instagram', '📷', 2010], ['Frozen', '❄️', 2013], ['Nintendo Switch', '🕹️', 2017], ['Fortnite', '🪂', 2017], ['Barbie (película)', '👛', 2023]
    ]
  }
];

function comparable(topic, a, b) {
  const [low, high] = [Math.min(a[2], b[2]), Math.max(a[2], b[2])];
  return topic.gap ? high - low >= topic.gap : high / low >= topic.ratio;
}

if (typeof module !== 'undefined') module.exports = { TOPICS, comparable };
