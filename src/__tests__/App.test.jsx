import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest, graphql } from 'msw';
import { server } from '../mocks/server';
import { workouts } from '../../server/data';
import App from '../App';

const start = async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: /comenzar/i }));
};

describe('App', () => {
  it('muestra la bienvenida y entra a la aplicación', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /bienvenido/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /beneficios de la actividad física/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /cc by 4.0/i })).toBeInTheDocument();
    expect(screen.queryByText('Carrera de resistencia')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /comenzar/i }));
    expect(await screen.findByText('Carrera de resistencia')).toBeInTheDocument();
  });

  it('vuelve a la bienvenida con el botón Inicio', async () => {
    await start();
    await screen.findByText('Carrera de resistencia');
    await userEvent.click(screen.getByRole('button', { name: /inicio/i }));
    expect(screen.getByRole('heading', { name: /bienvenido/i })).toBeInTheDocument();
  });

  it('lista los entrenamientos del REST', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res(ctx.delay(100), ctx.json(workouts))));
    await start();
    expect(screen.getByRole('status')).toHaveTextContent(/cargando entrenamientos/i);
    expect(await screen.findByText('Carrera de resistencia')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /ver detalle/i })).toHaveLength(4);
  });

  it('muestra error si el REST falla', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res(ctx.status(500))));
    await start();
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar los entrenamientos');
  });

  it('filtra por categoría', async () => {
    await start();
    await screen.findByText('Carrera de resistencia');
    await userEvent.selectOptions(screen.getByRole('combobox'), 'fuerza');
    expect(within(screen.getByRole('main')).getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('Fuerza tren superior')).toBeInTheDocument();
  });

  it('muestra mensaje si no hay entrenamientos', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res(ctx.json([]))));
    await start();
    expect(await screen.findByText(/no hay entrenamientos/i)).toBeInTheDocument();
  });

  it('muestra el detalle vía GraphQL y vuelve a la lista', async () => {
    await start();
    await screen.findByText('Fuerza tren superior');
    await userEvent.click(screen.getAllByRole('button', { name: /ver detalle/i })[1]);
    expect(await screen.findByText(/Press de banca: 4 series × 8 repeticiones/)).toBeInTheDocument();
    expect(screen.getByText('380')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /volver/i }));
    expect(await screen.findByRole('combobox')).toBeInTheDocument();
  });

  it('muestra error si falla el detalle', async () => {
    server.use(graphql.query('Workout', (req, res, ctx) => res(ctx.errors([{ message: 'Detalle caído' }]))));
    await start();
    await screen.findByText('Carrera de resistencia');
    await userEvent.click(screen.getAllByRole('button', { name: /ver detalle/i })[0]);
    expect(await screen.findByRole('alert')).toHaveTextContent('Detalle caído');
  });

  it('agrega y quita un entrenamiento del plan, y lo persiste', async () => {
    await start();
    await screen.findByText('Carrera de resistencia');
    await userEvent.click(screen.getAllByRole('button', { name: /ver detalle/i })[0]);
    await userEvent.click(await screen.findByRole('button', { name: /agregar a mi plan/i }));
    expect(screen.getByTestId('plan-count')).toHaveTextContent('1');
    expect(JSON.parse(localStorage.getItem('plan-entrenamientos'))).toEqual(['1']);

    await userEvent.click(screen.getByRole('button', { name: /quitar de mi plan/i }));
    await waitFor(() => expect(screen.getByTestId('plan-count')).toHaveTextContent('0'));
  });

  it('marca "En mi plan" en la lista', async () => {
    localStorage.setItem('plan-entrenamientos', JSON.stringify(['3']));
    await start();
    expect(await screen.findByText('En mi plan')).toBeInTheDocument();
  });
  it('muestra el footer con los datos de contacto', () => {
    render(<App />);
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent('Movimiento Sano SpA');
    expect(footer).toHaveTextContent('+56 2 2555 0123');
    expect(footer).toHaveTextContent('contacto@movimientosano.example');
    expect(footer).toHaveTextContent('Av. Providencia 1345, piso 8, Providencia, Santiago');
  });

  it('navega a las rutinas por edad', async () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /principal/i });
    expect(nav).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /rutinas por edad/i }));
    expect(screen.getByRole('button', { name: /rutinas por edad/i })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('heading', { name: 'Jóvenes' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Adultos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Tercera edad' })).toBeInTheDocument();
  });

  it('navega a la alimentación saludable', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /alimentación saludable/i }));
    expect(screen.getByRole('heading', { name: 'Desayuno' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Almuerzo' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Once' })).toBeInTheDocument();
    const photos = screen.getAllByRole('img');
    expect(photos).toHaveLength(9);
    photos.forEach((img) => expect(img).toHaveAttribute('alt', expect.stringMatching(/\S/)));
    expect(screen.getByRole('heading', { name: /créditos de las fotografías/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /cc0|cc by/i }).length).toBeGreaterThanOrEqual(9);
  });

  it('navega a quiénes somos', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /quiénes somos/i }));
    expect(screen.getByRole('heading', { name: 'Quiénes somos' })).toBeInTheDocument();
    expect(screen.getByText(/empresa chilena fundada en el año 2018/i)).toBeInTheDocument();
    expect(screen.getByText(/fomentar los hábitos saludables/i)).toBeInTheDocument();
    expect(screen.getByText('Nutricionista')).toBeInTheDocument();
    ['Pedro Ramírez', 'Valentina Soto', 'Matías Fuentes', 'Andrés Castillo'].forEach((n) => {
      expect(screen.getByText(n).tagName).toBe('STRONG');
    });
  });

  it('navega a entrenamientos desde el menú y sale del detalle al cambiar de página', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /^entrenamientos$/i }));
    await screen.findByText('Carrera de resistencia');
    await userEvent.click(screen.getAllByRole('button', { name: /ver detalle/i })[0]);
    await screen.findByRole('button', { name: /volver/i });
    await userEvent.click(screen.getByRole('button', { name: /rutinas por edad/i }));
    await userEvent.click(screen.getByRole('button', { name: /^entrenamientos$/i }));
    expect(await screen.findByRole('combobox')).toBeInTheDocument();
  });
});
