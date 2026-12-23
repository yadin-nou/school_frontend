import processAPI, { DataMemberAPI } from "../../HelperAxios/axiosConnected";

const authRoute = "/api/v1/auth";
const baseURL = import.meta.env.VITE_SERVER_URL;
const urlRoute = `${baseURL}${authRoute}`;

export const signupNewUserAPI = async (data) => {
  data.cpassword = undefined; // make cpassword to empty
  data.phone = +data.phone; //convert phone to number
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
