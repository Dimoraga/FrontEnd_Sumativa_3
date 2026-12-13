const comenzar = () => cy.contains('button', 'Comenzar').click();

describe('Seguimiento de entrenamientos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra la página de bienvenida y entra a la aplicación', () => {
    cy.contains('h2', 'Bienvenido');
    cy.contains('h2', 'Beneficios de la actividad física');
    cy.get('.hero').should('have.css', 'background-image').and('include', 'hero.jpg');
    cy.get('.workout-card').should('not.exist');
    comenzar();
    cy.get('.workout-card').should('have.length', 4);
  });

  it('lista los entrenamientos disponibles', () => {
    comenzar();
    cy.contains('h1', 'Seguimiento de entrenamientos');
    cy.get('.workout-card').should('have.length', 4);
    cy.contains('.workout-card', 'HIIT express').should('contain', '20 min').and('contain', 'cardio');
  });

  it('filtra los entrenamientos por categoría', () => {
    comenzar();
    cy.get('select').select('cardio');
    cy.get('.workout-card').should('have.length', 2);
    cy.get('select').select('fuerza');
    cy.get('.workout-card').should('have.length', 1).and('contain', 'Fuerza tren superior');
  });

  it('muestra el detalle con ejercicios y calorías', () => {
    comenzar();
    cy.contains('.workout-card', 'Fuerza tren superior').contains('button', 'Ver detalle').click();
    cy.contains('h2', 'Fuerza tren superior');
    cy.contains('Calorías quemadas').should('contain', '380');
    cy.get('.exercises li').should('have.length', 3);
    cy.contains('Press de banca: 4 series × 8 repeticiones');
  });

  it('vuelve a la lista desde el detalle', () => {
    comenzar();
    cy.contains('.workout-card', 'Yoga y movilidad').contains('button', 'Ver detalle').click();
    cy.contains('button', 'Volver').click();
    cy.get('.workout-card').should('have.length', 4);
  });

  it('agrega un entrenamiento al plan y lo mantiene tras recargar', () => {
    comenzar();
    cy.contains('.workout-card', 'Carrera de resistencia').contains('button', 'Ver detalle').click();
    cy.contains('button', 'Agregar a mi plan').click();
    cy.get('[data-testid="plan-count"]').should('have.text', '1');
    cy.reload();
    comenzar();
    cy.get('[data-testid="plan-count"]').should('have.text', '1');
    cy.contains('.workout-card', 'Carrera de resistencia').should('contain', 'En mi plan');
  });
  it('navega a rutinas por edad desde el menú', () => {
    cy.contains('nav button', 'Rutinas por edad').click();
    cy.contains('h2', 'Rutinas de ejercicio recomendadas');
    cy.get('.info-card').should('have.length', 3);
    cy.contains('h3', 'Tercera edad');
  });

  it('navega a alimentación saludable y ve desayuno, almuerzo y once', () => {
    cy.contains('nav button', 'Alimentación saludable').click();
    cy.contains('h3', 'Desayuno');
    cy.contains('h3', 'Almuerzo');
    cy.contains('h3', 'Once');
  });

  it('muestra las fotos de las comidas cargadas correctamente', () => {
    cy.contains('nav button', 'Alimentación saludable').click();
    cy.get('.meal-card img').should('have.length', 9).each(($img) => {
      // Las fotos son lazy: se desplaza hasta cada una y se espera a que cargue.
      cy.wrap($img).scrollIntoView().should(($el) => {
        expect($el[0].naturalWidth, `imagen "${$el.attr('alt')}"`).to.be.greaterThan(0);
      });
    });
    cy.contains('h3', 'Créditos de las fotografías');
  });

  it('muestra quiénes somos desde el menú', () => {
    cy.contains('nav button', 'Quiénes somos').click();
    cy.contains('h2', 'Quiénes somos');
    cy.contains('empresa chilena fundada en el año 2018');
    cy.contains('fomentar los hábitos saludables');
    cy.get('.founders li').should('have.length', 4);
    cy.contains('.founders li strong', 'Pedro Ramírez').should('have.css', 'font-weight', '700');
    cy.contains('.founders li', 'Pedro Ramírez').should('contain', 'Desarrollador web');
  });

  it('muestra el footer con los datos de contacto en todas las páginas', () => {
    cy.get('footer').should('contain', 'Av. Providencia 1345, piso 8, Providencia, Santiago')
      .and('contain', '+56 2 2555 0123')
      .and('contain', 'contacto@movimientosano.example');
    comenzar();
    cy.get('footer').should('be.visible');
  });
});
