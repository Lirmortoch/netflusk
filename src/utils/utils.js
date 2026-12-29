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
export const dateRanges = {
  'now-playing': () => ({ min: shiftDays(-49), max: shiftDays(0) }),
  'upcoming':   () => ({ min: shiftDays(1),   max: shiftDays(21) }),
  'airing-today':() => ({ min: shiftDays(0),   max: shiftDays(0) }),
  'on-the-air':   () => ({ min: shiftDays(0),   max: shiftDays(7) }),
};