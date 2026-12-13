import { routines } from '../data/content';

export default function Routines() {
  return (
    <section aria-labelledby="routines-title">
      <h2 id="routines-title">Rutinas de ejercicio recomendadas</h2>
      <p className="page-intro">
        Sugerencias generales según la etapa de la vida. Antes de iniciar cualquier programa, consulta a un
        profesional de la salud.
      </p>
      <div className="info-grid">
        {routines.map((r) => (
          <article key={r.id} className="info-card">
            <h3>{r.title}</h3>
            <p className="meta"><span className="badge">{r.range}</span></p>
            <p><strong>Objetivo:</strong> {r.goal}</p>
            <p><strong>Frecuencia:</strong> {r.frequency}</p>
            <ul>
              {r.exercises.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <p className="tip">{r.tip}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
