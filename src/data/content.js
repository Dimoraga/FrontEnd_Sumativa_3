// Contenido informativo estático de las páginas de rutinas y alimentación.
export const routines = [
  {
    id: 'jovenes',
    title: 'Jóvenes',
    range: 'Hasta los 29 años',
    goal: 'Desarrollar fuerza, resistencia y buenos hábitos que duren toda la vida.',
    frequency: '4 a 5 días por semana, 45 a 60 minutos por sesión.',
    exercises: [
      'Trote o bicicleta a ritmo moderado: 30 minutos',
      'Circuito de fuerza con peso corporal: sentadillas, flexiones y planchas',
      'Intervalos de alta intensidad (HIIT): 15 a 20 minutos, 2 veces por semana',
      'Deportes en equipo o actividades al aire libre',
    ],
    tip: 'Incluye siempre calentamiento y estiramientos para prevenir lesiones.',
  },
  {
    id: 'adultos',
    title: 'Adultos',
    range: 'De 30 a 60 años',
    goal: 'Mantener la masa muscular, cuidar el corazón y manejar el estrés.',
    frequency: '3 a 5 días por semana, 30 a 60 minutos por sesión.',
    exercises: [
      'Caminata rápida, natación o bicicleta: 30 a 40 minutos',
      'Entrenamiento de fuerza con pesas livianas o bandas elásticas, 2 veces por semana',
      'Ejercicios de movilidad y core para cuidar la espalda',
      'Yoga o pilates una vez por semana para flexibilidad y relajación',
    ],
    tip: 'Aumenta la carga de forma gradual y respeta los días de descanso.',
  },
  {
    id: 'mayores',
    title: 'Tercera edad',
    range: 'Desde los 60 años',
    goal: 'Conservar la autonomía, el equilibrio y la salud de huesos y articulaciones.',
    frequency: '3 a 5 días por semana, 20 a 40 minutos por sesión.',
    exercises: [
      'Caminatas suaves de 20 a 30 minutos en terreno plano',
      'Ejercicios de equilibrio: apoyo en una pierna junto a una silla o muro',
      'Fuerza ligera: levantarse de una silla, elevaciones con bandas elásticas',
      'Estiramientos suaves y movilidad de hombros, caderas y tobillos',
    ],
    tip: 'Prefiere ejercicios de bajo impacto, mantente hidratado y consulta a tu médico antes de comenzar.',
  },
];

export const meals = [
  {
    id: 'desayuno',
    title: 'Desayuno',
    intro: 'Una buena primera comida aporta energía y saciedad para la mañana.',
    options: [
      {
        name: 'Avena con frutas',
        text: 'Avena cocida con leche o bebida vegetal, plátano, fruta fresca y semillas.',
        image: '/img/avena.jpg',
        alt: 'Dos bowls de avena con plátano, papaya, mango y semillas de sésamo',
        credit: { author: 'Sannidhishetty', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', page: 'https://commons.wikimedia.org/wiki/File:Tropical_Fruit_%26_Nut_Overnight_Oats_Bowl.jpg' },
      },
      {
        name: 'Tostada con palta',
        text: 'Pan integral con palta, huevo cocido y hojas de espinaca.',
        image: '/img/palta.jpg',
        alt: 'Tostada integral con palta, huevo cocido y espinaca',
        credit: { author: 'Joseph Gonzalez miracletwentyone', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', page: 'https://commons.wikimedia.org/wiki/File:Avocado_and_Egg_Toast_(Unsplash).jpg' },
      },
      {
        name: 'Yogur con frutos rojos',
        text: 'Yogur natural sin azúcar con frambuesas, moras y arándanos, y semillas de chía.',
        image: '/img/yogur.jpg',
        alt: 'Pocillos de yogur natural con frambuesas, moras y arándanos',
        credit: { author: 'Missvain', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', page: 'https://commons.wikimedia.org/wiki/File:Granola_and_yogurt_-_Bubbles_%2B_Brunch_2018_-_Sarah_Stierch_02.jpg' },
      },
    ],
  },
  {
    id: 'almuerzo',
    title: 'Almuerzo',
    intro: 'Un plato equilibrado combina proteína, verduras y carbohidratos de calidad.',
    options: [
      {
        name: 'Pollo con ensalada',
        text: 'Pechuga de pollo a la plancha con ensalada chilena y arroz integral.',
        image: '/img/pollo.jpg',
        alt: 'Ensalada con pollo a la plancha, lechuga, rabanitos y tomate cherry',
        credit: { author: 'Shixart1985', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://commons.wikimedia.org/wiki/File:Fresh_garden_salad_with_grilled_chicken,_lettuce,_radishes,_and_a_creamy_dressing_undefined.jpg' },
      },
      {
        name: 'Legumbres',
        text: 'Lentejas o porotos con verduras y una porción de ensalada fresca.',
        image: '/img/lentejas.jpg',
        alt: 'Plato hondo de lentejas con verduras',
        credit: { author: 'Mx. Granger', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', page: 'https://commons.wikimedia.org/wiki/File:Amy%27s_lentil_vegetable_soup.jpg' },
      },
      {
        name: 'Pescado al horno',
        text: 'Merluza o salmón al horno con verduras asadas y quínoa.',
        image: '/img/salmon.jpg',
        alt: 'Salmón al horno con limón sobre verduras asadas',
        credit: { author: 'Gerda Arendt', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', page: 'https://commons.wikimedia.org/wiki/File:Steckenroth,_salmon_on_baked_vegetables.jpg' },
      },
    ],
  },
  {
    id: 'once',
    title: 'Once',
    intro: 'La once chilena puede ser ligera y nutritiva si eliges bien los acompañamientos.',
    options: [
      {
        name: 'Pan con queso y tomate',
        text: 'Rebanada de pan con tomate, albahaca y una porción de queso, acompañada de una infusión sin azúcar.',
        image: '/img/pan.jpg',
        alt: 'Pan tostado con tomate, albahaca y queso',
        credit: { author: 'jeffreyw', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://commons.wikimedia.org/wiki/File:Blue_cheese_and_tomato_sandwiches.jpg' },
      },
      {
        name: 'Fruta y frutos secos',
        text: 'Una fruta de temporada con un puñado de almendras o nueces.',
        image: '/img/frutos.jpg',
        alt: 'Almendras y higos secos sobre una mesa oscura',
        credit: { author: 'Roberta Sorge robertina', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', page: 'https://commons.wikimedia.org/wiki/File:Nuts_and_Fruit_(Unsplash).jpg' },
      },
      {
        name: 'Huevo y verduras',
        text: 'Revuelto de huevo con espinaca, junto a una rebanada de pan de masa madre.',
        image: '/img/huevo.jpg',
        alt: 'Revuelto de huevo con espinaca y rodajas de pepino',
        credit: { author: 'HaJunkiyada', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', page: 'https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Scrambled_eggs_with_spinach.jpg' },
      },
    ],
  },
];

export const company = {
  name: 'Movimiento Sano SpA',
  contact: 'Camila Rojas, Atención al cliente',
  phone: '+56 2 2555 0123',
  email: 'contacto@movimientosano.example',
  address: 'Av. Providencia 1345, piso 8, Providencia, Santiago',
};
