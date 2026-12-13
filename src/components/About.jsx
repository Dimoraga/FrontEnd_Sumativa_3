import { company } from '../data/content';

const FOUNDERS = [
  { name: 'Pedro Ramírez', role: 'Desarrollador web', text: 'Diseña y construye las herramientas digitales.' },
  { name: 'Valentina Soto', role: 'Nutricionista', text: 'Orienta sobre alimentación saludable.' },
  { name: 'Matías Fuentes', role: 'Kinesiólogo', text: 'Cuida el movimiento y la prevención de lesiones.' },
  { name: 'Andrés Castillo', role: 'Ingeniero comercial', text: 'Lidera la gestión y el crecimiento del proyecto.' },
];

export default function About() {
  return (
    <section aria-labelledby="about-title">
      <h2 id="about-title">Quiénes somos</h2>
      <p className="page-intro">
        Somos {company.name}, una empresa chilena fundada en el año 2018 por un desarrollador web, una
        nutricionista, un kinesiólogo y un ingeniero comercial.
      </p>
      <div className="info-card mission">
        <h3>Nuestra misión</h3>
        <p>
          Creemos que es necesario fomentar los hábitos saludables en la población mediante el ejercicio, la
          comida saludable y la vida sana.
        </p>
      </div>
      <h3 className="founders-title">Quienes fundamos la empresa</h3>
      <ul className="founders">
        {FOUNDERS.map((f) => (
          <li key={f.role} className="info-card">
            <strong>{f.name}</strong>
            <span className="role">{f.role}</span>
            <span>{f.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
