import { Route, Routes } from "react-router-dom";
import DefaultLayout from "../components/layout/DefaultLayout";
import UserLayout from "../components/layout/UserLayout";
import { HomePage, ReActiveUser, SignIn, SignUp } from "../pages";
import VerifyUser from "../pages/auth/VerifyUser";

const AppRoutes = () => {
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

          {/* <Route index element={<DashboardPage />}></Route>
          <Route path="/user/profile" element={<ProfilePage />}></Route> */}

          {/*Staff Route*/}

          {/* <Route index element={<DashboardPage />}></Route>
          <Route path="/user/profile" element={<ProfilePage />}></Route> */}

          {/*Admin Route*/}

          {/* <Route
            path="/user/reviews"
            element={user?.role === "admin" ? <Reviewspage /> : msg}
          ></Route> */}

          {/*Page not found*/}
          {/* <Route path="*" element={<PageNotFound />}></Route> */}
        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
