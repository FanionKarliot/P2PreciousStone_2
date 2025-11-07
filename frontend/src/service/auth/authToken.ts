export const tokenStorage = {
  get: (): string | null => localStorage.getItem("token"),
  set: (token: string) => localStorage.setItem("token", token),
  remove: () => localStorage.removeItem("token"),
};