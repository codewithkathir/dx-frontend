const STORAGE_KEY = "dx_admin_auth";

/**
 * Save auth (encoded)
 */
export const saveAuth = (user: unknown) => {
  const encoded = btoa(JSON.stringify(user));
  localStorage.setItem(STORAGE_KEY, encoded);
};

/**
 * Get auth
 */
export const getAuth = () => {
  const encoded = localStorage.getItem(STORAGE_KEY);
  if (!encoded) return null;

  try {
    return JSON.parse(atob(encoded));
  } catch {
    return null;
  }
};

/**
 * Clear auth
 */
export const clearAuth = () => {
  localStorage.removeItem(STORAGE_KEY);
};
