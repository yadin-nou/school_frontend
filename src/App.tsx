import { useEffect } from "react";
import "./App.css";
import { toast } from "react-toastify";

const App = () => {
  useEffect(() => {
    toast.success("Welcome to the page");
  }, []);
  return (
    <>
      <div>
        <h2 className="text-center">Welcome to my School Canteen.</h2>
      </div>
    </>
  );
};

export default App;
