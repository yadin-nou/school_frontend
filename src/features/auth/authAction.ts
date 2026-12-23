import { signupNewUserAPI, userObj } from "./authAPI";

export const signupNewUserAction = async (data: userObj) => {
  const result = await signupNewUserAPI(data);
  return result;
};
