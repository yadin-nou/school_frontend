import { Dispatch } from "@reduxjs/toolkit";
import {
  activateData,
  getNewAccessJWTAPI,
  LoginPayload,
  ReActiveUserAPI,
  SignInUserAPI,
  signupNewUserAPI,
  userObj,
  VerifyUserAPI,
} from "./authAPI";
import {
  getLocalStorage,
  getSessionStorage,
  removeLocalStorage,
  removeSessionStorage,
  setSessionStorage,
} from "../../localStorage/storage";
import { getUserAction } from "../user/userAction";
import { setUser } from "../user/userSlice";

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

export const AutoLoginAuthUser = async (dis: Dispatch) => {
  const accessJWT = getSessionStorage("accessJWT");
  if (accessJWT) {
    getUserAction(dis);
    console.log("Authologin,accessJWT ");
    return;
  }
  const refreshJWT = getLocalStorage("refreshJWT");

  if (refreshJWT) {
    const result = await getNewAccessJWTAPI();
    // console.log(result, "get New Access JWT API");
    if (result?.status === "success") {
      const accessToken = result?.payload as string;
      console.log(accessToken, "Renew Access JWT by refresh");
      //set new AccessJWT to store in broswer
      setSessionStorage(accessToken);
      getUserAction(dis);
      console.log("Renew Access JWT succesfully");
    } else {
      console.log("RefreshJWT Expired too");

      removeLocalStorage("refreshJWT");
      removeSessionStorage("accessJWT");
      dis(setUser(null));
    }
  }
};
