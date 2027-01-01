import React from "react";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";

const UserLayout = () => {
  return (
    <>
      {/* wrapper */}
      <div className="w-full">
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
    </>
  );
};

export default UserLayout;
