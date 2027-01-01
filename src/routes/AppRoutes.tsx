import { Route, Routes } from "react-router-dom";
import DefaultLayout from "../components/layout/DefaultLayout";
import UserLayout from "../components/layout/UserLayout";
import {
  AdminDashboard,
  HomePage,
  PageNotFound,
  ParentDashboard,
  ReActiveUser,
  SignIn,
  SignUp,
  StaffDashboard,
} from "../pages";
import VerifyUser from "../pages/auth/VerifyUser";

import { useAppSelector } from "../redux/hook";
import { Users } from "../features/user/userSlice";

const AppRoutes = () => {
  //we identify shape of userInfo by refer as user:Users|null
  //The as keyword forces TypeScript to override its own guess with the shape you provide
  // { user: ... } matches the wrapper object returned by state.userInfo.
  //Users | null (a union type) means user can be either a full Users object (email, fName, lName, phone, role) or null when nobody is logged in.
  const { user } = useAppSelector((state) => state.userInfo) as {
    user: Users | null;
  };
  const isAdmin = user?.role === "admin";
  const isStaff = user?.role === "staff";
  const isParent = user?.role === "parent";
  return (
    <>
      {" "}
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<HomePage />}></Route>
          <Route path="/signup" element={<SignUp />}></Route>
          <Route path="/activate-user" element={<VerifyUser />}></Route>
          <Route path="/re-active" element={<ReActiveUser />}></Route>
          <Route path="/login" element={<SignIn />}></Route>
          {/* <Route path="/books" element={<HomePage />}></Route>
          
       
          <Route path="/logout" element={<HomePage />}></Route>
          
          <Route path="/carts" element={<CartPage />}></Route> */}
          {/* <Route
            path="/forget-password"
            element={<ForgetPasswordPage />}
          ></Route>
          <Route path="*" element={<PageNotFound />}></Route> */}
        </Route>

        <Route path="/user" element={<UserLayout />}>
          {/*Parent Route*/}
          {
            isParent && (
              <>
                <Route index element={<ParentDashboard />}></Route>
              </>
            )
            /*
          <Route path="/user/profile" element={<ProfilePage />}></Route> */
          }

          {/*Staff Route*/}
          {
            isStaff && (
              <>
                <Route index element={<StaffDashboard />}></Route>
              </>
            )
            /*
          <Route path="/user/profile" element={<ProfilePage />}></Route> */
          }

          {/*Admin Route*/}
          {
            isAdmin && (
              <>
                <Route index element={<AdminDashboard />}></Route>
              </>
            )
            /* <Route
            path="/user/reviews"
            element={user?.role === "admin" ? <Reviewspage /> : msg}
          ></Route> */
          }

          {/*Page not found*/}
          <Route path="*" element={<PageNotFound />}></Route>
        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
