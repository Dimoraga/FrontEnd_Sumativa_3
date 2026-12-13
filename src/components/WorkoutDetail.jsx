import { useEffect, useState } from 'react';
import { fetchWorkoutDetail } from '../api';

export default function WorkoutDetail({ workout, inPlan, onTogglePlan, onBack }) {
  const [detail, setDetail] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setDetail(null);
    setError(null);
    fetchWorkoutDetail(workout.id)
      .then((d) => active && setDetail(d))
      .catch((e) => active && setError(e.message));
    return () => {
      active = false;
    };
  }, [workout.id]);

  return (
    <section className="detail" aria-labelledby="detail-title">
      <button className="btn btn-ghost" onClick={onBack}>← Volver</button>
      <h2 id="detail-title">{workout.title}</h2>
      <p className="meta">
        <span>{workout.duration} min</span>
        <span className="badge">{workout.category}</span>
      </p>
      <button className={inPlan ? 'btn btn-secondary' : 'btn btn-primary'} onClick={onTogglePlan}>
        {inPlan ? 'Quitar de mi plan' : 'Agregar a mi plan'}
      </button>

      {error && <p role="alert" className="error">{error}</p>}
      {!detail && !error && <p role="status">Cargando detalle...</p>}
      {detail && (
        <>
          <p className="calories">
            Calorías quemadas: <strong>{detail.caloriesBurned}</strong> kcal
          </p>
          <ul className="exercises">
            {detail.exercises.map((ex) => (
              <li key={ex.name}>
                {ex.name}: {ex.sets} series × {ex.reps} repeticiones
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
