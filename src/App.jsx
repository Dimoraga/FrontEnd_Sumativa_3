import { useEffect, useState } from 'react';
import { fetchWorkouts } from './api';
import { loadPlan, savePlan, togglePlan } from './plan';
import Welcome from './components/Welcome';
import WorkoutList from './components/WorkoutList';
import WorkoutDetail from './components/WorkoutDetail';
import Routines from './components/Routines';
import Meals from './components/Meals';
import About from './components/About';
import Footer from './components/Footer';
import './App.css';

const PAGES = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'entrenamientos', label: 'Entrenamientos' },
  { id: 'rutinas', label: 'Rutinas por edad' },
  { id: 'alimentacion', label: 'Alimentación saludable' },
  { id: 'nosotros', label: 'Quiénes somos' },
];

export default function App() {
  const [page, setPage] = useState('inicio');
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('todas');
  const [selectedId, setSelectedId] = useState(null);
  const [plan, setPlan] = useState(loadPlan);

  useEffect(() => {
    fetchWorkouts()
      .then(setWorkouts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = (id) => {
    const next = togglePlan(plan, id);
    setPlan(next);
    savePlan(next);
  };

  const goTo = (id) => {
    setSelectedId(null);
    setPage(id);
  };

  const categories = ['todas', ...new Set(workouts.map((w) => w.category))];
  const visible = category === 'todas' ? workouts : workouts.filter((w) => w.category === category);
  const selected = workouts.find((w) => w.id === selectedId);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <h1>Seguimiento de entrenamientos</h1>
          <nav aria-label="Principal">
            <ul className="nav-list">
              {PAGES.map((p) => (
                <li key={p.id}>
                  <button
                    className="nav-link"
                    aria-current={page === p.id ? 'page' : undefined}
                    onClick={() => goTo(p.id)}
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="container">
        {page === 'inicio' && <Welcome onStart={() => goTo('entrenamientos')} />}
        {page === 'rutinas' && <Routines />}
        {page === 'alimentacion' && <Meals />}
        {page === 'nosotros' && <About />}

        {page === 'entrenamientos' && (
          <>
            <p className="plan-summary">
              Entrenamientos en mi plan: <strong data-testid="plan-count">{plan.length}</strong>
            </p>

            {loading && <p role="status">Cargando entrenamientos...</p>}
            {error && <p role="alert" className="error">{error}</p>}

            {!loading && !error && selected && (
              <WorkoutDetail
                workout={selected}
                inPlan={plan.includes(selected.id)}
                onTogglePlan={() => handleToggle(selected.id)}
                onBack={() => setSelectedId(null)}
              />
            )}

            {!loading && !error && !selected && (
              <>
                <div className="field">
                  <label htmlFor="category">Categoría</label>
                  <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <WorkoutList workouts={visible} plan={plan} onSelect={setSelectedId} />
              </>
            )}
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
