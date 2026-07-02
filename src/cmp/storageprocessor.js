const STORAGE_KEY = "17a039b7-e6e8-4750-b439-5cf93fbc33de";

export function getStorage() {
  const storage = localStorage.getItem(STORAGE_KEY);
  if (!storage) {
    storage = { projects: [] };
  }
  return JSON.parse(storage);
}

export function setStorage(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
