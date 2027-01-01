import { SubmitEvent, useEffect, useState } from "react";
import useFormHook from "../../hooks/useFormHook";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AlertMessage from "../../components/alert/AlertMessage";
import { SignInUserAction } from "../../features/auth/authAction";
import { toast } from "react-toastify";
import {
  getLocalStorage,
  getSessionStorage,
  setLocalStorage,
  setSessionStorage,
} from "../../localStorage/storage";
import { useDispatch } from "react-redux";
import { getUserAction } from "../../features/user/userAction";
import { useAppSelector } from "../../redux/hook";
import { Users } from "../../features/user/userSlice";

const SignIn = () => {
  const [spinner, setSpinner] = useState(false);
  const [linkSpinner, setLinkSpinner] = useState(false);
  const [show, setShow] = useState(false);
  const { user } = useAppSelector((state) => state.userInfo) as {
    user: Users | null;
  };
  const navi = useNavigate();
  const location = useLocation();
  type SignInForm = {
    email: string;
    password: string;
  };
  const initial: SignInForm = {
    email: "",
    password: "",
  };
  const { formData, setFormData, handleOnChange } =
    useFormHook<SignInForm>(initial);
  const dispatch = useDispatch();
  const formSignIn = [
    {
      type: "email",
      name: "email",
      label: "Email",
      required: true,
      placeholder: "Eg: yourname@gmail.com",
      value: formData.email,
    },

    {
      type: "password",
      name: "password",
      label: "Password",
      required: true,
      placeholder: "*******",
      value: formData.password,
    },
  ];

  const handleSubmitSignInUser = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSpinner(true);
    // console.log(formData);
    const pendingREs = SignInUserAction(formData);
    toast.promise(pendingREs, { pending: "Please wait..." });
    const result = await pendingREs;
    if (result?.status === "success") {
      //store accessJWt and refreshJWT on the browser.
      //destrure paylaod which accessJWt & refreshJWT are string.
      //because payload data member is unknown datatype
      type LoginPayload = {
        accessJWT: string;
        refreshJWT: string;
      };
      const { accessJWT, refreshJWT } = result?.payload as LoginPayload;
      setLocalStorage(refreshJWT);
      setSessionStorage(accessJWT);
      //call getUserAction;
      const userDispatch = await getUserAction(dispatch);
      //console.log(user?.status);
      if (userDispatch?.status === "success") {
        toast.success(userDispatch?.message);
        setSpinner(false);
        // if login from the prevoius location,please check the useEffect();
        return;
      } else {
        // console.log(user.status, " helo");
        toast.error(userDispatch?.message);
        setSpinner(false);
      }
    } else {
      console.log(result);
      toast.error(result?.message);
      setSpinner(false);
    }
  };
  const from = location.state?.from || "/user";
  useEffect(() => {
    //if refresh page, we have to check storage first
    if (getSessionStorage("accessJWT") || getLocalStorage("refreshJWT")) {
      setLinkSpinner(true);
      setTimeout(() => {
        setLinkSpinner(false);
        user?._id ? navi(from, { replace: true }) : getUserAction(dispatch);
      }, 1000);
    } else {
      setLinkSpinner(false);
    }
  }, [user?._id, navi]);
  return (
    <>
      {" "}
      <div className="hero bg-amber-50 ">
        {!linkSpinner ? (
          <>
            {!show ? (
              <div className="hero-content flex-col justify-between  lg:flex-row-reverse gap-10">
                <div>
                  <h1 className="text-5xl font-bold text-purple-900">
                    Don't be late to place order Lunch
                    <br />
                    before
                    <span className="text-amber-600"> 9.30am</span>
                  </h1>
                  <p className="py-6 text-gray-600">
                    Orders close at <strong>9:30am</strong>. Late or cancel
                    orders can't be accepted.
                  </p>
                </div>
                <fieldset className="fieldset rounded-box  border w-full  mx-auto pt-2 p-1 ps-2 text-gray-500">
                  <legend className="fieldset-legend  text-purple-900 text-4xl">
                    Login
                  </legend>
                  <form onSubmit={handleSubmitSignInUser}>
                    {formSignIn.map((fm, k) => (
                      <div key={k + 1}>
                        <label className="label">{fm.label}</label>
                        <br />
                        <input
                          type={fm.type}
                          className="input text-gray-900 w-xs sm:w-xl" //// 320px on phones, 448px from 640px up
                          placeholder={fm.placeholder}
                          required={fm.required}
                          name={fm.name}
                          value={fm.value}
                          onChange={handleOnChange}
                        />
                      </div>
                    ))}

                    {spinner ? (
                      <button
                        disabled
                        className="btn w-full mt-2 mb-2 bg-purple-900 text-white"
                      >
                        <span className="loading loading-spinner"></span>
                        Loading
                      </button>
                    ) : (
                      <button className="btn w-full mt-2 mb-2  bg-purple-900 hover:bg-amber-600 text-white">
                        Submit
                      </button>
                    )}
                  </form>
                  <div>
                    <p className="p-3 text-gray-600 text-xl">
                      Forget Password?{" "}
                      <Link
                        to="/forget-password"
                        className="hover:text-amber-600 hover:text-xl"
                      >
                        Reset Now
                      </Link>
                    </p>
                  </div>
                </fieldset>
              </div>
            ) : (
              <div className="hero-content lg:flex-row-reverse gap-10">
                <AlertMessage
                  clc="alert-success"
                  mgs="Your account has been added, please check your email to
                activate."
                />
              </div>
            )}
          </>
        ) : (
          <>
            <span className="loading loading-bars loading-xl"></span>
          </>
        )}
      </div>
    </>
  );
};

export default SignIn;
