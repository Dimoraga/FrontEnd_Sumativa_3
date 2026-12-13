const FEATURES = [
  { icon: '📋', title: 'Explora', text: 'Revisa los entrenamientos disponibles y filtra por categoría.' },
  { icon: '🔥', title: 'Conoce el detalle', text: 'Consulta ejercicios, series, repeticiones y calorías quemadas.' },
  { icon: '🎯', title: 'Arma tu plan', text: 'Guarda tus favoritos y sigue tu progreso en un solo lugar.' },
];

export default function Welcome({ onStart }) {
  return (
    <>
      <div className="hero">
        <section className="welcome" aria-labelledby="welcome-title">
          <h2 id="welcome-title">Bienvenido a tu seguimiento de entrenamientos</h2>
          <p className="lead">
            Organiza tu rutina de ejercicio: descubre entrenamientos, revisa su detalle y construye tu plan personal.
          </p>
          <ul className="features">
            {FEATURES.map((f) => (
              <li key={f.title}>
                <span aria-hidden="true" className="feature-icon">{f.icon}</span>
                <strong>{f.title}</strong>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
          <button className="btn btn-primary btn-lg" onClick={onStart}>
            Comenzar
          </button>
        </section>
      </div>

      <section className="benefits" aria-labelledby="benefits-title">
        <h2 id="benefits-title">Beneficios de la actividad física</h2>
        <p>
          Hacer ejercicio de forma regular fortalece el corazón y los pulmones, ayuda a mantener un peso saludable y
          mejora la fuerza de músculos y huesos. Además, reduce el estrés y la ansiedad, mejora el estado de ánimo y
          favorece un sueño más profundo y reparador. Quienes se mantienen activos suelen tener más energía durante
          el día, mayor concentración y un menor riesgo de enfermedades como la diabetes tipo 2 o la hipertensión.
          Entrenar al aire libre suma además el contacto con la naturaleza y la compañía de otras personas, lo que
          vuelve el hábito más motivador y fácil de sostener en el tiempo. No hace falta empezar con rutinas
          exigentes: unos 30 minutos de movimiento la mayoría de los días ya marcan una gran diferencia.
        </p>
      </section>

      <p className="credit">
        Foto: Tuula Sipilä,{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Helsinki_City_Run_(half_marathon)_in_Finland,_2024_May.jpg">
          Helsinki City Run
        </a>
        , licencia{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, vía Wikimedia Commons.
      </p>
    </>
  );
}
