import React, { useEffect } from "react";
import Header from "./Header";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { useAppSelector } from "../../redux/hook";
import { Users } from "../../features/user/userSlice";

const UserLayout = () => {
  const { user } = useAppSelector((state) => state.userInfo) as {
    user: Users | null;
  };
  const navi = useNavigate();
  useEffect(() => {
    !user?._id && navi("/login", { replace: true });
  }, [user?._id]);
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
