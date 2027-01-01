import { useEffect } from "react";
import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import { useAppDispatch } from "./redux/hook";
import { getLocalStorage, getSessionStorage } from "./localStorage/storage";
import { AutoLoginAuthUser } from "./features/auth/authAction";

const App = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const autoLogin = async () => {
      if (getSessionStorage("accessJWT") || getLocalStorage("refreshJWT")) {
        await AutoLoginAuthUser(dispatch);
      } else {
        console.log("All storages are removed.");
      }
    };
    //if refresh page, we have to check storage first
    autoLogin();
  }, [dispatch]);
  return (
    <div>
      <AppRoutes />
    </div>
  );
};

export default App;
