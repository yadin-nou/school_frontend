import { getLocalStorage, getSessionStorage } from "../localStorage/storage";

// called on every request, so it always gets the current token
export const authHeaders = (arg = {}) => ({
  authorization: `Bearer ${getSessionStorage("accessJWT")}`,
  ...arg,
});
//it is different style of code from above function with the return
export const authHeadersRefreshJWT = (arg = {}) => {
  return { authorization: `Bearer ${getLocalStorage("refreshJWT")}`, ...arg };
};
