import { useEffect } from "react";
import "./App.css";
import { toast } from "react-toastify";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  return (
    <div>
      <AppRoutes />
    </div>
  );
};

export default App;
