// Servidor mock: REST (/api/workouts) y GraphQL (/graphql) en el puerto 4000.
import http from 'node:http';
import { buildSchema, graphql } from 'graphql';
import { workouts, details } from './data.js';

const schema = buildSchema(`
  type Exercise { name: String!, sets: Int!, reps: Int! }
  type WorkoutDetail { id: ID!, caloriesBurned: Int!, exercises: [Exercise!]! }
  type Query { workout(id: ID!): WorkoutDetail }
`);

const root = {
  workout: ({ id }) => (details[id] ? { id, ...details[id] } : null),
};

const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
};

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/workouts') {
    return send(res, 200, workouts);
  }
  if (req.method === 'POST' && req.url === '/graphql') {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', async () => {
      try {
        const { query, variables } = JSON.parse(raw);
        send(res, 200, await graphql({ schema, source: query, rootValue: root, variableValues: variables }));
      } catch {
        send(res, 400, { errors: [{ message: 'Solicitud inválida' }] });
      }
    });
    return;
  }
  send(res, 404, { error: 'No encontrado' });
});

server.listen(4000, '127.0.0.1', () => console.log('API mock en http://localhost:4000'));
