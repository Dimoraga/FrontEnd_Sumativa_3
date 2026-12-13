// Plan personal del usuario, guardado en localStorage.
const KEY = 'plan-entrenamientos';

export function loadPlan() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function savePlan(ids) {
  localStorage.setItem(KEY, JSON.stringify(ids));
}

export function togglePlan(ids, id) {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}
