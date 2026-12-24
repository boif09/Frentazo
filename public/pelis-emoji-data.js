// Películas y series: [título, emojis, tipo]. Tipo: 'p' película, 's' serie.
const MOVIES = [
  ['El rey león', '🦁👑', 'p'], ['Buscando a Nemo', '🔎🐠', 'p'], ['Frozen', '❄️👭⛄', 'p'], ['Titanic', '🚢🧊💔', 'p'], ['Harry Potter', '⚡👓🧙‍♂️', 'p'],
  ['Spider-Man', '🕷️👨', 'p'], ['Batman', '🦇👨', 'p'], ['Toy Story', '🤠🧸🚀', 'p'], ['Ratatouille', '🐀👨‍🍳🇫🇷', 'p'], ['Up', '👴🎈🏠', 'p'],
  ['Coco', '💀🎸🇲🇽', 'p'], ['Jurassic Park', '🦖🦕🏞️', 'p'], ['Tiburón', '🦈🏖️😱', 'p'], ['E.T.', '👽🚲🌕', 'p'], ['King Kong', '🦍🏙️✈️', 'p'],
  ['Solo en casa', '👦🏠🎄', 'p'], ['Los Cazafantasmas', '👻🚫🚗', 'p'], ['Piratas del Caribe', '🏴‍☠️⚓🌴', 'p'], ['Charlie y la fábrica de chocolate', '👦🎫🏭🍫', 'p'], ['El señor de los anillos', '🧙‍♂️💍🌋', 'p'],
  ['Star Wars', '⭐⚔️🌌', 'p'], ['Regreso al futuro', '🚗⚡⏰', 'p'], ['La Sirenita', '🧜‍♀️🦀🌊', 'p'], ['La Bella y la Bestia', '👸📚🌹👹', 'p'], ['Blancanieves', '👸🍎7️⃣', 'p'],
  ['Cenicienta', '👸👠🎃', 'p'], ['Aladdín', '🧞‍♂️🪔🐒', 'p'], ['Pinocho', '🤥🪵👦', 'p'], ['Peter Pan', '🧚👦🐊🪝', 'p'], ['Rapunzel (Enredados)', '👸💇‍♀️🗼', 'p'],
  ['Vaiana', '👧🌊🌺⛵', 'p'], ['Encanto', '🏠🦋✨🇨🇴', 'p'], ['Del revés', '🧠😀😢😡', 'p'], ['Cars', '🏎️🏁⚡', 'p'], ['Los Increíbles', '👨‍👩‍👧‍👦🦸💥', 'p'],
  ['Monstruos, S. A.', '👹🚪👧', 'p'], ['Bambi', '🦌🌲🔥', 'p'], ['Dumbo', '🐘👂🎪', 'p'], ['101 dálmatas', '💯➕1️⃣🐶', 'p'], ['El libro de la selva', '👦🐻🐍🌴', 'p'],
  ['Shrek', '👹🫏🏰', 'p'], ['El Gato con Botas', '🐱👢⚔️', 'p'], ['Madagascar', '🦁🦓🦒🦛🏝️', 'p'], ['Kung Fu Panda', '🐼🥋', 'p'], ['Cómo entrenar a tu dragón', '👦🐉🎓', 'p'],
  ['Ice Age', '🧊🐘🐿️🌰', 'p'], ['Los Minions', '🍌👓💛', 'p'], ['Zootrópolis', '🐰👮🦊🏙️', 'p'], ['Super Mario Bros.: La película', '🍄👨🐢🏰', 'p'], ['Una película de Minecraft', '⛏️🟩🐷', 'p'],
  ['Barbie', '👱‍♀️👛💗', 'p'], ['Mary Poppins', '☂️👩🎶', 'p'], ['Matilda', '👧📚✨🏫', 'p'], ['Wicked', '🧙‍♀️💚🩷', 'p'], ['El Grinch', '💚😠🎄🎁', 'p'],
  ['Avatar', '🔵👤🌳🏹', 'p'], ['Jumanji', '🎲🦏🌴', 'p'], ['Rocky', '🥊🏃‍♂️🥇', 'p'], ['Karate Kid', '🥋👦🧓', 'p'], ['Los juegos del hambre', '👧🏹🔥🍽️', 'p'],
  ['Crepúsculo', '🧛‍♂️👧🐺', 'p'], ['Noche en el museo', '🌙🏛️🦖', 'p'], ['Pesadilla antes de Navidad', '💀🎃🎄', 'p'], ['Matrix', '🕶️💊💻', 'p'], ['Godzilla', '🦎🏙️🔥🇯🇵', 'p'],
  ['Las guerreras k-pop', '🎤👧👧👧👹', 'p'], ['Stranger Things', '🚲👧🔦👾', 's'], ['Miércoles', '👧🖤🖐️', 's'], ['La casa de papel', '🏠📄🎭💶', 's'], ['Los Simpson', '🍩👨‍👩‍👧‍👧💛', 's'],
  ['Bob Esponja', '🧽🍍🌊', 's'], ['Pokémon', '👦⚡🐭🔴', 's'], ['Doraemon', '🐱💙🔔🚪', 's'], ['One Piece', '🏴‍☠️👒🍖', 's'], ['Dragon Ball', '🐉🟠⭐', 's'],
  ['La Patrulla Canina', '🐶🚒🚓', 's'], ['Friends', '🛋️☕👫👫👫', 's'], ['Juego de tronos', '⚔️👑🐉', 's'], ['MasterChef', '👩‍🍳🏆🔪', 's'], ['Heidi', '👧🐐🏔️👴', 's']
];

if (typeof module !== 'undefined') module.exports = { MOVIES };
