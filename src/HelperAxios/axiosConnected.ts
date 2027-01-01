import axios, { type AxiosRequestConfig, type Method } from "axios";
import { GiConsoleController } from "react-icons/gi";
export interface DataMemberAPI {
  method: Method; // "get", "post", "put", "patch", "delete"
  url: string;
  data?: unknown; // optional: GET and DELETE have no body
  headers?: AxiosRequestConfig["headers"]; // optional: use axios's own headers type
}

export interface ApiResult {
  status: string;
  message: string;
  payload?: unknown;
}

const processAPI = async ({
  method,
  url,
  data,
  headers,
}: DataMemberAPI): Promise<ApiResult> => {
  // Promise is the value which arrive later because :An async function always returns a Promise, so you write the type of the final value inside:
  try {
    //console.log(url, ",", method, ",", data, headers);
    const isGet = method.toLowerCase() === "get";
    const response = await axios<ApiResult>({
      method,
      url,
      data,
      headers,
    });
    const defaultMessages: Record<string, string> = {
      post: "Created successfully",
      put: "Updated successfully",
      patch: "Updated successfully",
      delete: "Deleted successfully",
      // get: "Get successfully",
    };
    // 204 = success with no body
    if (response.status === 204) {
      return {
        status: "success",
        message: defaultMessages[method?.toLowerCase()] || "Done successfully",
      };
    }

    if (!response.data || typeof response.data !== "object") {
      //console.log(response.data);
      return {
        status: "error",
        message: "Unexpected response from server. Please refresh.",
      };
    }

    return response.data;
  } catch (error) {
    //axios.isAxiosError(error) does  check, and the { message?: string; error?: string }
    //  part describes the shape of your server's error response.
    // Anything else falls through to the instanceof Error check.
    if (axios.isAxiosError<{ message?: string; error?: string }>(error)) {
      return {
        status: "error",
        message:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message,
      };
    }

    return {
      status: "error",
      message: error instanceof Error ? error.message : "Something went wrong",
    };
  }
};

export default processAPI;
