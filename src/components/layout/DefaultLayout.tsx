import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

const DefaultLayout = () => {
  return (
    <>
      {/* wrapper */}
      <div className="bg-base-100 w-full">
        {/* container */}
        <div className="max-w-6xl mx-auto px-4">
          {/* navbar */}
          <Header />
          {/* main */}
          <div>
            <Outlet />
          </div>

          {/* footer */}
          <div>
            <Footer />
          </div>
        </div>
      </div>
      ;
    </>
  );
};

export default DefaultLayout;
