export default function WorkoutList({ workouts, plan, onSelect }) {
  if (workouts.length === 0) {
    return <p>No hay entrenamientos en esta categoría.</p>;
  }
  return (
    <ul className="workout-list">
      {workouts.map((w) => (
        <li key={w.id} className="workout-card">
          <h2>{w.title}</h2>
          <p className="meta">
            <span>{w.duration} min</span>
            <span className="badge">{w.category}</span>
            {plan.includes(w.id) && <span className="badge badge-plan">En mi plan</span>}
          </p>
          <button className="btn btn-primary" onClick={() => onSelect(w.id)}>
            Ver detalle
          </button>
        </li>
      ))}
    </ul>
  );
}
