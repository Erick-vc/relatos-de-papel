import type { Book, Review } from '../types/Book'

const TOTAL_BOOKS = 500
const TOTAL_COVERS = 6

// 25 inicios x 20 finales = 500 títulos únicos
const titleStarts = [
  'El jardín', 'La casa', 'El silencio', 'La memoria', 'El secreto',
  'La sombra', 'El mapa', 'La canción', 'El viaje', 'La promesa',
  'El archivo', 'La herencia', 'El faro', 'La biblioteca', 'El invierno',
  'La última carta', 'El guardián', 'La ciudad', 'El eco', 'La hija',
  'El reloj', 'La noche', 'El laberinto', 'La luz', 'El cuaderno',
]

const titleEndings = [
  'de los olvidados', 'del viento', 'de las mareas', 'de ceniza', 'del norte',
  'de los espejos', 'de papel', 'del último tren', 'de las golondrinas', 'de cristal',
  'de los ausentes', 'del bosque', 'de medianoche', 'de sal', 'del relojero',
  'de las mil puertas', 'de otoño', 'del fin del mundo', 'de los náufragos', 'de piedra',
]

const firstNames = [
  'Lucía', 'Mateo', 'Carmen', 'Andrés', 'Elena', 'Javier', 'Valeria', 'Tomás', 'Irene', 'Rafael',
  'Marina', 'Diego', 'Beatriz', 'Hugo', 'Alba', 'Gonzalo', 'Nuria', 'Emilio', 'Clara', 'Sergio',
]

const lastNames = [
  'Navarro', 'Quiroga', 'Salcedo', 'Montes', 'Ibáñez', 'Villar', 'Arroyo', 'Serrano', 'Peralta', 'Robles',
  'Cárdenas', 'Fuentes', 'Lozano', 'Medina', 'Rivas', 'Bravo', 'Escudero', 'Palacios', 'Duarte', 'Valverde',
]

const publishers = [
  'Ediciones Tinta Clara', 'Editorial Puerto Gris', 'Letras del Sur', 'Casa Alondra',
  'Ediciones La Veleta', 'Editorial Nogal', 'Página Abierta', 'Libros del Umbral',
]

const places = [
  'un pueblo costero', 'el casco antiguo de Toledo', 'una aldea de montaña', 'la Barcelona de posguerra',
  'un puerto del Caribe', 'el sur de Chile', 'una isla casi deshabitada', 'el centro de Buenos Aires',
]

const categories = [
  {
    name: 'Novela',
    tags: ['familia', 'drama', 'contemporánea', 'identidad', 'costumbrismo'],
    plots: [
      'Tres hermanos se reencuentran para vender la casa familiar',
      'Una profesora jubilada decide contar por fin su verdadera historia',
    ],
  },
  {
    name: 'Misterio',
    tags: ['crimen', 'suspense', 'detectives', 'secretos', 'investigación'],
    plots: [
      'Una inspectora reabre un caso que todos daban por cerrado',
      'La desaparición de un librero destapa décadas de mentiras',
    ],
  },
  {
    name: 'Fantasía',
    tags: ['magia', 'aventura', 'criaturas', 'mundos imaginarios', 'épica'],
    plots: [
      'Una aprendiz de maga descubre una puerta que no debería existir',
      'El último heredero de una orden secreta despierta un poder antiguo',
    ],
  },
  {
    name: 'Ciencia ficción',
    tags: ['futuro', 'tecnología', 'distopía', 'espacio', 'inteligencia artificial'],
    plots: [
      'Una ingeniera recibe mensajes enviados desde dentro de cien años',
      'Una máquina empieza a recordar una vida que nunca tuvo',
    ],
  },
  {
    name: 'Romance',
    tags: ['amor', 'segundas oportunidades', 'cartas', 'encuentros', 'emotivo'],
    plots: [
      'Dos desconocidos comparten por error la misma casa de verano',
      'Una carta perdida reúne a una pareja veinte años después',
    ],
  },
  {
    name: 'Histórica',
    tags: ['historia', 'guerra', 'época', 'memoria', 'saga'],
    plots: [
      'Una impresora clandestina arriesga su vida para salvar unos manuscritos',
      'Un cartógrafo caído en desgracia recibe un último encargo de la corona',
    ],
  },
  {
    name: 'Terror',
    tags: ['sobrenatural', 'casas encantadas', 'miedo', 'oscuridad', 'psicológico'],
    plots: [
      'Una familia se instala en una casa donde nadie se atreve a entrar',
      'Cada noche, a la misma hora, alguien llama a la puerta equivocada',
    ],
  },
  {
    name: 'Juvenil',
    tags: ['amistad', 'instituto', 'crecimiento', 'aventura', 'verano'],
    plots: [
      'Cuatro amigos encuentran un diario que predice lo que va a ocurrir',
      'Una adolescente recién llegada se une al club más extraño del instituto',
    ],
  },
]

const synopsisEndings = [
  'Nada volverá a ser igual cuando la verdad salga a la luz.',
  'Una historia sobre la pérdida, la lealtad y el valor de empezar de nuevo.',
  'Lo que empieza como una casualidad acabará cambiando su destino.',
  'Un relato absorbente que se lee de principio a fin sin respiro.',
  'Pero hay secretos que prefieren seguir enterrados.',
  'Para seguir adelante, antes habrá que enfrentarse al pasado.',
]

const reviewUsers = [
  'Ana G.', 'Pablo R.', 'Marta S.', 'Luis F.', 'Sofía M.', 'Jorge T.',
  'Laura P.', 'Carlos D.', 'Inés V.', 'Daniel C.', 'Paula H.', 'Miguel A.',
]

const commentsByRating: Record<number, string[]> = {
  2: [
    'Esperaba más, se me hizo bastante lento.',
    'La idea es buena, pero no terminó de engancharme.',
    'Los personajes me resultaron planos.',
    'Me costó llegar al final.',
  ],
  3: [
    'Entretenido, aunque algo previsible.',
    'Cumple, pero no creo que lo relea.',
    'Empieza muy bien y luego pierde fuerza.',
    'Correcto para pasar el rato.',
  ],
  4: [
    'Muy recomendable, con personajes bien construidos.',
    'Una lectura estupenda, solo le sobran algunas páginas.',
    'Me gustó mucho la ambientación.',
    'Bien escrito y con un final a la altura.',
  ],
  5: [
    'Me ha encantado, lo leí en dos días.',
    'Una joya, de lo mejor que he leído este año.',
    'Imposible dejar de leerlo.',
    'Precioso de principio a fin, ya lo he regalado dos veces.',
  ],
}

const reviewRatings = [5, 4, 2, 5, 3, 4]

// Elige un elemento de la lista; al llegar al final vuelve a empezar
function pick<T>(list: T[], position: number): T {
  return list[position % list.length]
}

// Elige `count` elementos consecutivos a partir de una posición
function pickMany<T>(list: T[], start: number, count: number): T[] {
  return Array.from({ length: count }, (_, i) => pick(list, start + i))
}

function createIsbn(id: number): string {
  const base = `97884${String(id).padStart(7, '0')}`
  const sum = [...base].reduce((acc, digit, i) => acc + Number(digit) * (i % 2 === 0 ? 1 : 3), 0)
  return `${base}${(10 - (sum % 10)) % 10}`
}

function createDate(position: number): string {
  const year = 2024 + (position % 2)
  const month = String(((position * 5) % 12) + 1).padStart(2, '0')
  const day = String(((position * 3) % 28) + 1).padStart(2, '0')
  return `${year}-${month}-${day}`
}

let nextReviewId = 1

function createReviews(index: number): Review[] {
  const count = (Math.floor(index / 3) % 4) + 1

  return pickMany(reviewUsers, index, count).map((user, i) => {
    const rating = pick(reviewRatings, Math.floor(index / 5) + i)
    return {
      id: nextReviewId++,
      user,
      rating,
      comment: pick(commentsByRating[rating], index + i),
      date: createDate(index + i),
    }
  })
}

// Los Math.floor(index / n) hacen que cada lista avance a un ritmo distinto,
// para que no se repitan siempre las mismas combinaciones
function createBook(index: number): Book {
  const id = index + 1
  const titleStart = pick(titleStarts, index)
  const titleEnding = pick(titleEndings, (index % titleStarts.length) + Math.floor(index / titleStarts.length))
  const firstName = pick(firstNames, index)
  const lastName = pick(lastNames, index + Math.floor(index / firstNames.length))
  const category = pick(categories, index)
  const round = Math.floor(index / categories.length)
  const place = pick(places, index + Math.floor(round / 2))
  const plot = pick(category.plots, round)
  const synopsisEnding = pick(synopsisEndings, Math.floor(index / 7))
  const reviews = createReviews(index)
  const average = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length

  return {
    id,
    isbn: createIsbn(id),
    title: `${titleStart} ${titleEnding}`,
    author: `${firstName} ${lastName}`,
    category: category.name,
    tags: pickMany(category.tags, round, 3),
    price: 8 + ((index * 7) % 22) + 0.95,
    cover: `/covers/cover${(index % TOTAL_COVERS) + 1}.jpg`,
    synopsis: `Ambientada en ${place}. ${plot}. ${synopsisEnding}`,
    year: 1970 + ((index * 17) % 54),
    pages: 120 + ((index * 37) % 601),
    publisher: pick(publishers, index + round),
    stock: (index * 13 + 20) % 51,
    rating: Math.round(average * 10) / 10,
    reviews,
  }
}

export const books: Book[] = Array.from({ length: TOTAL_BOOKS }, (_, index) => createBook(index))
