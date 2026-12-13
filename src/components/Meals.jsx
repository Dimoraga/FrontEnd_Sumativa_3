import { meals } from '../data/content';

const allOptions = meals.flatMap((m) => m.options);

export default function Meals() {
  return (
    <section aria-labelledby="meals-title">
      <h2 id="meals-title">Recomendaciones de alimentación saludable</h2>
      <p className="page-intro">
        Ideas simples para cada momento del día. Una alimentación variada complementa tu entrenamiento.
      </p>
      {meals.map((m) => (
        <section key={m.id} className="meal-section" aria-labelledby={`meal-${m.id}`}>
          <h3 id={`meal-${m.id}`}>{m.title}</h3>
          <p>{m.intro}</p>
          <div className="info-grid">
            {m.options.map((o) => (
              <article key={o.name} className="info-card meal-card">
                <img src={o.image} alt={o.alt} width="800" height="600" loading="lazy" />
                <h4>{o.name}</h4>
                <p>{o.text}</p>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="photo-credits" aria-labelledby="credits-title">
        <h3 id="credits-title">Créditos de las fotografías</h3>
        <p>Imágenes de Wikimedia Commons con licencias libres.</p>
        <ul>
          {allOptions.map((o) => (
            <li key={o.name}>
              {o.name}: <a href={o.credit.page}>foto</a> de {o.credit.author}, licencia{' '}
              <a href={o.credit.licenseUrl}>{o.credit.license}</a>.
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
