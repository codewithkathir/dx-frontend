export type UserRole = 'admin' | 'client' | null;

// 🔴 TEMP SAMPLE AUTH (replace with real auth later)
export const getAuth = () => {
  return {
    isAuthenticated: true, // change to false to test redirect
    role: 'admin' as UserRole, // 'admin' | 'client'
  };
};
