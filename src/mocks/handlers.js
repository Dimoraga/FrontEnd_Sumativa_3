import { rest, graphql } from 'msw';
import { workouts, details } from '../../server/data';

export const handlers = [
  rest.get('/api/workouts', (req, res, ctx) => res(ctx.status(200), ctx.json(workouts))),
  graphql.query('Workout', (req, res, ctx) => {
    const d = details[req.variables.id];
    return res(ctx.data({ workout: d ? { id: req.variables.id, ...d } : null }));
  }),
];
