import {
  activateData,
  ReActiveUserAPI,
  SignInUserAPI,
  signupNewUserAPI,
  userObj,
  VerifyUserAPI,
} from "./authAPI";

export const signupNewUserAction = async (data: userObj) => {
  const result = await signupNewUserAPI(data);
  return result;
};

export const VerifyUserAction = async (data: activateData) => {
  const result = await VerifyUserAPI(data);
  return result;
};

export const ReactivateUserAction = async (data: userObj) => {
  const result = await ReActiveUserAPI(data);
  return result;
};

export const SignInUserAction = async (data: userObj) => {
  const result = await SignInUserAPI(data);
  return result;
};
