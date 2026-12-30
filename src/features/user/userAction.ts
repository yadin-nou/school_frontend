import { getUserAPI } from "./userAPI";
export const getUserAction = async () => {
  const result = await getUserAPI();
};
