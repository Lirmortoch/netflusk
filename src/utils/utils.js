export function wordToRegularCase(word) {
  return word[0].toUpperCase() + word.slice(1);
}

export function getJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
export function setJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const formatDateISO = (d) => d.toISOString().slice(0, 10); 
export const shiftDays = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return formatDateISO(d);
};