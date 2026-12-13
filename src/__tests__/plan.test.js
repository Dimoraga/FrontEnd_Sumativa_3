import { loadPlan, savePlan, togglePlan } from '../plan';

describe('plan', () => {
  it('devuelve [] si no hay nada guardado', () => {
    expect(loadPlan()).toEqual([]);
  });

  it('guarda y carga el plan', () => {
    savePlan(['1', '2']);
    expect(loadPlan()).toEqual(['1', '2']);
  });

  it('devuelve [] si el contenido guardado es inválido', () => {
    localStorage.setItem('plan-entrenamientos', '{no-json');
    expect(loadPlan()).toEqual([]);
  });

  it('agrega y quita ids', () => {
    expect(togglePlan([], '1')).toEqual(['1']);
    expect(togglePlan(['1', '2'], '1')).toEqual(['2']);
  });
});
