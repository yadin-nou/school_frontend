export const setLocalStorage = (refreshJWT: string) => {
  localStorage.setItem("refreshJWT", refreshJWT);
};

export const getLocalStorage = (refreshJWT: string) => {
  return localStorage.getItem(refreshJWT);
};
export const removeLocalStorage = (refreshJWT: string) => {
  return localStorage.removeItem(refreshJWT);
};

export const setSessionStorage = (accessJWT: string) => {
  sessionStorage.setItem("accessJWT", accessJWT);
};

export const getSessionStorage = (accessJWT: string) => {
  return sessionStorage.getItem(accessJWT);
};

export const removeSessionStorage = (accessJWT: string) => {
  return sessionStorage.removeItem(accessJWT);
};
