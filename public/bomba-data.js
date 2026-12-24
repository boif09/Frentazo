// Temas de "La bomba". Deben tener muchas respuestas posibles: puede jugar bastante gente.
const THEMES = [
  'Cosas que hay en una cocina', 'Cosas que hay en un baño', 'Cosas que hay en una clase', 'Cosas que hay en un supermercado', 'Cosas que hay en una playa', 'Cosas que hay en un hospital',
  'Cosas que hay en un parque', 'Cosas que hay en un avión', 'Cosas que hay en una granja', 'Cosas que hay en un coche', 'Cosas que llevas en la mochila', 'Cosas que llevas en la maleta',
  'Cosas que hay debajo de la cama', 'Cosas que caben en un bolsillo', 'Cosas redondas', 'Cosas cuadradas', 'Cosas rojas', 'Cosas verdes', 'Cosas amarillas', 'Cosas blancas', 'Cosas que vuelan', 'Cosas que flotan',
  'Cosas con ruedas', 'Cosas que se enchufan', 'Cosas que hacen ruido', 'Cosas que huelen mal', 'Cosas que huelen bien', 'Cosas frías', 'Cosas que queman', 'Cosas blandas', 'Cosas que se rompen fácilmente', 'Cosas que se pierden siempre',
  'Cosas que dan miedo', 'Cosas que dan vergüenza', 'Cosas que dan asco', 'Cosas que dan risa', 'Cosas pegajosas', 'Cosas de papel', 'Cosas de madera', 'Cosas de cristal', 'Cosas que se abren y se cierran',
  'Cosas que haces por la mañana', 'Cosas que haces antes de dormir', 'Cosas que haces en verano', 'Cosas que haces en Navidad', 'Cosas que se hacen en una boda', 'Cosas que se hacen con agua', 'Cosas que no se pueden hacer en clase',
  'Excusas para no hacer los deberes', 'Excusas para llegar tarde', 'Frases típicas de una madre', 'Frases típicas de un profesor', 'Motivos para llorar', 'Regalos de cumpleaños', 'Regalos malísimos',
  'Animales con cuatro patas', 'Animales que viven en el agua', 'Animales que vuelan', 'Animales de la selva', 'Animales pequeños', 'Animales con pelo', 'Animales que dan miedo', 'Nombres para un perro',
  'Frutas', 'Verduras y hortalizas', 'Postres', 'Bebidas', 'Ingredientes de una pizza', 'Sabores de helado', 'Comidas con queso', 'Comidas que se comen con las manos', 'Cosas para desayunar', 'Chuches y dulces', 'Platos típicos españoles',
  'Países de Europa', 'Países de fuera de Europa', 'Ciudades de España', 'Ciudades del mundo', 'Sitios para ir de vacaciones', 'Medios de transporte', 'Profesiones', 'Deportes', 'Instrumentos musicales', 'Asignaturas y cosas que se estudian',
  'Partes del cuerpo', 'Prendas de ropa', 'Muebles', 'Electrodomésticos y aparatos', 'Herramientas', 'Colores', 'Marcas de ropa', 'Marcas de coches', 'Tiendas conocidas', 'Aplicaciones del móvil',
  'Películas de Disney o Pixar', 'Películas que ha visto todo el mundo', 'Series de televisión', 'Personajes de dibujos animados', 'Superhéroes y villanos', 'Videojuegos', 'Personajes de videojuegos', 'Cantantes y grupos', 'Futbolistas', 'Famosos españoles', 'Actores y actrices',
  'Personajes de cuentos', 'Juegos de mesa', 'Disfraces de Carnaval', 'Nombres de chica', 'Nombres de chico', 'Nombres que empiezan por M', 'Nombres que empiezan por A', 'Apellidos',
  'Palabras que empiezan por CA', 'Palabras que empiezan por MA', 'Palabras que empiezan por PE', 'Palabras que empiezan por SO', 'Palabras que empiezan por TRA', 'Palabras que empiezan por BA', 'Palabras que acaban en -ÓN', 'Palabras que acaban en -ADO', 'Palabras que riman con "gato"', 'Palabras que riman con "camión"',
  'Palabras en inglés', 'Palabras de una sola sílaba', 'Palabras con la letra Ñ', 'Palabras con la letra Z', 'Palabras relacionadas con el mar', 'Palabras relacionadas con el invierno', 'Palabras relacionadas con Halloween', 'Palabras relacionadas con la música'
];

if (typeof module !== 'undefined') module.exports = { THEMES };
