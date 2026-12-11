import { useEffect } from "react";
import "./App.css";
import { toast } from "react-toastify";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  useEffect(() => {
    toast.success("Welcome to the page");
  }, []);
  return (
    <>
      <AppRoutes />
    </>
  );
};

export default App;
