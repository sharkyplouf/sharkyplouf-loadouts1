const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
export async function getItems(){
  const r = await fetch(BASE + '/api/items');
  return r.json();
}
export async function getLoadouts(){
  const r = await fetch(BASE + '/api/loadouts');
  return r.json();
}
export async function createLoadout(payload){
  const r = await fetch(BASE + '/api/loadouts', {
    method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload)
  });
  if (!r.ok) throw new Error('Erreur serveur');
  return r.json();
}
