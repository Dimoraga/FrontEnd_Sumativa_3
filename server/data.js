// Datos de ejemplo compartidos por el servidor mock y las pruebas.
export const workouts = [
  { id: '1', title: 'Carrera de resistencia', duration: 45, category: 'cardio' },
  { id: '2', title: 'Fuerza tren superior', duration: 60, category: 'fuerza' },
  { id: '3', title: 'HIIT express', duration: 20, category: 'cardio' },
  { id: '4', title: 'Yoga y movilidad', duration: 30, category: 'flexibilidad' },
];

export const details = {
  1: {
    caloriesBurned: 450,
    exercises: [
      { name: 'Trote suave', sets: 1, reps: 1 },
      { name: 'Series de velocidad', sets: 6, reps: 1 },
    ],
  },
  2: {
    caloriesBurned: 380,
    exercises: [
      { name: 'Press de banca', sets: 4, reps: 8 },
      { name: 'Dominadas', sets: 3, reps: 10 },
      { name: 'Remo con barra', sets: 4, reps: 10 },
    ],
  },
  3: {
    caloriesBurned: 250,
    exercises: [
      { name: 'Burpees', sets: 5, reps: 12 },
      { name: 'Saltos de tijera', sets: 5, reps: 30 },
    ],
  },
  4: {
    caloriesBurned: 120,
    exercises: [
      { name: 'Saludo al sol', sets: 3, reps: 5 },
      { name: 'Perro boca abajo', sets: 3, reps: 8 },
    ],
  },
};
