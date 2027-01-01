import { authHeadersRefreshJWT } from "../../HelperAxios/authHeader";
import processAPI, { DataMemberAPI } from "../../HelperAxios/axiosConnected";

const authRoute = "/api/v1/auth";
const baseURL = import.meta.env.VITE_SERVER_URL;
const urlRoute = `${baseURL}${authRoute}`;
export type userObj = {
  fName?: string;
  lName?: string;
  status?: "active" | "inactive";
  role?: "parent" | "admin" | "staff";
  email?: string;
  phone?: string;
  password?: string;
  refreshJWT?: string;
  avatar?: string;
  cpassword?: string;
};

export type LoginPayload = {
  accessJWT: string;
  refreshJWT: string;
};
export const signupNewUserAPI = async (data: userObj) => {
  //  console.log(urlRoute);
  data.cpassword = undefined; // make cpassword to empty
  const user: DataMemberAPI = {
    method: "post",
    url: urlRoute + "/register",
    data,
    headers: {
      "Content-Type": "application/json",
    },
  };
  const result = await processAPI(user);
  return result;
};

export type activateData = {
  sessionId: string;
  t: string;
};

export const VerifyUserAPI = async (data: activateData) => {
  const user: DataMemberAPI = {
    method: "post",
    url: urlRoute + "/activate-user",
    data,
    headers: {
      "Content-Type": "application/json",
    },
  };
  const result = await processAPI(user);
  return result;
};

export const ReActiveUserAPI = async (data: userObj) => {
  const user: DataMemberAPI = {
    method: "post",
    url: urlRoute + "/reactivate-user",
    data,
    headers: {
      "Content-Type": "application/json",
    },
  };
  const result = await processAPI(user);
  return result;
};

export const SignInUserAPI = async (data: userObj) => {
  // console.log(data);
  const user: DataMemberAPI = {
    method: "post",
    url: urlRoute + "/login",
    data,
    headers: {
      "Content-Type": "application/json",
    },
  };
  const result = await processAPI(user);
  return result;
};

export const getNewAccessJWTAPI = async () => {
  const user: DataMemberAPI = {
    method: "get",
    url: urlRoute + "/renew-jwt",
    headers: authHeadersRefreshJWT({ "Content-Type": "application/json" }),
  };
  const result = await processAPI(user);
  return result;
};
