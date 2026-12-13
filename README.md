# Seguimiento de entrenamientos

Aplicación web para registrar y seguir planes de ejercicio. Lista los entrenamientos disponibles, muestra el detalle de cada uno y permite al usuario armar su propio plan. Proyecto de la Sumativa 3 de Frontend II (DUOC).

## Qué hace

- **Página de bienvenida** que resume en pocas líneas el propósito de la aplicación, con un botón "Comenzar", sobre una foto de personas haciendo deporte al aire libre.
- **Beneficios de la actividad física**, en un apartado de la misma página de inicio.
- **Menú de navegación** con cinco secciones: Inicio, Entrenamientos, Rutinas por edad, Alimentación saludable y Quiénes somos.
- **Rutinas por edad:** recomendaciones para jóvenes (hasta 29 años), adultos (30 a 60 años) y tercera edad (desde 60 años).
- **Alimentación saludable:** ideas para desayuno, almuerzo y once, cada una con su fotografía y créditos al pie de la página.
- **Quiénes somos:** breve presentación de Movimiento Sano SpA, su misión y los perfiles de quienes la fundaron.
- **Footer** con datos de contacto ficticios de la empresa (nombre, teléfono, correo y dirección de oficinas).
- **Lista de entrenamientos:** se obtiene de una API REST mock (`GET /api/workouts`) con título, duración y categoría (cardio, fuerza, flexibilidad).
- **Filtro por categoría** sobre el listado.
- **Detalle de entrenamiento:** se obtiene de una API GraphQL mock (`POST /graphql`) con los ejercicios, series, repeticiones y calorías quemadas.
- **Mi plan:** el usuario puede agregar o quitar entrenamientos de su plan. Se guarda en `localStorage`, así que se conserva al recargar la página.

## Diseño y accesibilidad

- Paleta en tonos azules claros definida con variables CSS (`:root` en `src/App.css`).
- Contraste de texto suficiente sobre los fondos claros (nivel AA de WCAG).
- Foco visible al navegar con teclado y botones de al menos 44 px de alto para uso táctil.
- Diseño responsive (una columna en móvil, dos en pantallas anchas) y respeto de `prefers-reduced-motion`.
- HTML semántico: `header`, `main`, encabezados jerárquicos, `label` asociado al filtro y `role="status"` / `role="alert"` para estados de carga y error.

## Datos de contacto (ficticios)

Los datos del footer (empresa "Movimiento Sano SpA", teléfono, correo con dominio `.example` y persona de contacto) y los nombres de quienes fundaron la empresa en "Quiénes somos" son inventados y están en `src/data/content.js`. La dirección de oficinas es Av. Providencia 1345, piso 8, Providencia, Santiago.

## Créditos de las imágenes

Todas las imágenes provienen de Wikimedia Commons con licencias libres (CC0, CC BY o CC BY-SA). Los créditos de las fotos de comidas (autor, enlace y licencia) están en `src/data/content.js` y se muestran al pie de la página "Alimentación saludable".

**Foto de la página de inicio**

Foto de fondo de la bienvenida (`public/hero.jpg`): *Helsinki City Run (half marathon) in Finland, 2024 May*, de Tuula Sipilä, publicada en [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Helsinki_City_Run_(half_marathon)_in_Finland,_2024_May.jpg) bajo licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). La atribución también aparece al pie de la página de inicio.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Interfaz | HTML, CSS, JavaScript, React 18 |
| Build / dev server | Vite |
| API mock | Servidor Node (`http`) con REST y GraphQL (`graphql`) |
| Pruebas unitarias | Jest, React Testing Library |
| Mock de red en pruebas | MSW (Mock Service Worker) v1 |
| Pruebas E2E | Cypress |

## Requisitos

- Node.js 18 o superior (se probó con Node 22)
- npm

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

Levanta la API mock en `http://127.0.0.1:4000` y la aplicación en **http://127.0.0.1:5173**. Vite redirige las rutas `/api` y `/graphql` hacia la API mock.

Para levantarlos por separado: `npm run api` (API mock) y `npm run web` (aplicación).

## Pruebas

### Unitarias (Jest + React Testing Library + MSW)

```bash
npm test                 # ejecuta las pruebas
npm run test:coverage    # ejecuta las pruebas con informe de cobertura
```

MSW simula las respuestas de las integraciones REST y GraphQL. El umbral mínimo de cobertura configurado es 70 % en sentencias, funciones y líneas (`jest.config.cjs`); la cobertura actual es 100 %.

### E2E (Cypress)

Con la aplicación corriendo (`npm run dev` en otra terminal):

```bash
npm run cy:run     # modo headless
npm run cy:open    # interfaz gráfica de Cypress
```

Las 11 pruebas están en `cypress/e2e/entrenamientos.cy.js`:

1. Muestra la página de bienvenida y entra a la aplicación.
2. Lista los entrenamientos disponibles.
3. Filtra los entrenamientos por categoría.
4. Muestra el detalle con ejercicios y calorías.
5. Vuelve a la lista desde el detalle.
6. Agrega un entrenamiento al plan y lo mantiene tras recargar.
7. Navega a rutinas por edad desde el menú.
8. Navega a alimentación saludable y ve desayuno, almuerzo y once.
9. Muestra las fotos de las comidas cargadas correctamente.
10. Muestra quiénes somos desde el menú.
11. Muestra el footer con los datos de contacto.

## Estructura

```
├── server/
│   ├── mock-server.js      # API mock REST + GraphQL
│   └── data.js             # datos de ejemplo (también usados en las pruebas)
├── src/
│   ├── App.jsx             # pantalla principal
│   ├── api.js              # cliente REST y GraphQL
│   ├── plan.js             # plan del usuario en localStorage
│   ├── components/         # Welcome, WorkoutList, WorkoutDetail, Routines, Meals, About, Footer
│   ├── data/content.js     # contenido de rutinas, comidas y datos de la empresa
│   ├── mocks/              # handlers y servidor MSW
│   └── __tests__/          # pruebas unitarias
├── public/hero.jpg         # foto de la página de inicio
├── public/img/             # fotos de las comidas
├── cypress/e2e/            # pruebas E2E
├── jest.config.cjs
├── cypress.config.js
└── vite.config.js
```
