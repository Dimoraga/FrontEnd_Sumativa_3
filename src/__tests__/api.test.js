import { rest, graphql } from 'msw';
import { server } from '../mocks/server';
import { fetchWorkouts, fetchWorkoutDetail } from '../api';

describe('api REST', () => {
  it('devuelve la lista de entrenamientos', async () => {
    const data = await fetchWorkouts();
    expect(data).toHaveLength(4);
    expect(data[0]).toMatchObject({ title: 'Carrera de resistencia', category: 'cardio' });
  });

  it('lanza error si el servidor falla', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res(ctx.status(500))));
    await expect(fetchWorkouts()).rejects.toThrow('No se pudo cargar los entrenamientos');
  });
});

describe('api GraphQL', () => {
  it('devuelve ejercicios y calorías', async () => {
    const d = await fetchWorkoutDetail('2');
    expect(d.caloriesBurned).toBe(380);
    expect(d.exercises).toHaveLength(3);
  });

  it('lanza error si el entrenamiento no existe', async () => {
    await expect(fetchWorkoutDetail('999')).rejects.toThrow('Entrenamiento no encontrado');
  });

  it('lanza error cuando GraphQL responde con errors', async () => {
    server.use(graphql.query('Workout', (req, res, ctx) => res(ctx.errors([{ message: 'Falla' }]))));
    await expect(fetchWorkoutDetail('1')).rejects.toThrow('Falla');
  });

  it('lanza error si el HTTP falla', async () => {
    server.use(graphql.operation((req, res, ctx) => res(ctx.status(500))));
    await expect(fetchWorkoutDetail('1')).rejects.toThrow('No se pudo cargar el detalle');
  });
});
