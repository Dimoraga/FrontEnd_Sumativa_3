import { company } from '../data/content';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h2>{company.name}</h2>
          <p>Contacto: {company.contact}</p>
        </div>
        <address>
          <p>
            Teléfono: <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
          </p>
          <p>
            Correo: <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p>Oficinas: {company.address}</p>
        </address>
      </div>
    </footer>
  );
}
