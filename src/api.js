// Cliente de las APIs: REST para el listado, GraphQL para el detalle.
export async function fetchWorkouts() {
  const res = await fetch('/api/workouts');
  if (!res.ok) throw new Error('No se pudo cargar los entrenamientos');
  return res.json();
}

const DETAIL_QUERY = `
  query Workout($id: ID!) {
    workout(id: $id) {
      id
      caloriesBurned
      exercises { name sets reps }
    }
  }
`;

export async function fetchWorkoutDetail(id) {
  const res = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: DETAIL_QUERY, variables: { id } }),
  });
  if (!res.ok) throw new Error('No se pudo cargar el detalle');
  const { data, errors } = await res.json();
  if (errors?.length) throw new Error(errors[0].message);
  if (!data?.workout) throw new Error('Entrenamiento no encontrado');
  return data.workout;
}
