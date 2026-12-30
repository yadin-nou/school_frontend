import { authHeaders } from "../../HelperAxios/authHeader";
import processAPI, { DataMemberAPI } from "../../HelperAxios/axiosConnected";
const urlRoute = "/api/v1/user";

export const getUserAPI = async () => {
  const user: DataMemberAPI = {
    method: "get",
    url: urlRoute + "/profile",
    headers: authHeaders({ "Content-Type": "application/json" }),
  };
  const result = await processAPI(user);
  return result;
};
