import { authHeaders } from "../../HelperAxios/authHeader";
import processAPI, { DataMemberAPI } from "../../HelperAxios/axiosConnected";
const baseURL = import.meta.env.VITE_SERVER_URL;
const urlEndPoint = "/api/v1/user";
const urlRoute = `${baseURL}${urlEndPoint}`;

export const getUserAPI = async () => {
  const user: DataMemberAPI = {
    method: "get",
    url: urlRoute + "/profile",
    headers: authHeaders({ "Content-Type": "application/json" }),
  };

  const result = await processAPI(user);
  return result;
};
