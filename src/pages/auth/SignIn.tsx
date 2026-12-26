import React, { useState } from "react";
import useFormHook from "../../hooks/useFormHook";
import { Link } from "react-router-dom";
import AlertMessage from "../../components/alert/AlertMessage";

const SignIn = () => {
  const [spinner, setSpinner] = useState(false);
  const [show, setShow] = useState(false);
  type SignInForm = {
    email: string;
    password: string;
  };
  const initial: SignInForm = {
    email: "",
    password: "",
  };
  const { formData, setFormData, pwdErrors, setPwdErrors, handleOnChange } =
    useFormHook<SignInForm>(initial);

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

  return (
    <>
      {" "}
      <div className="hero bg-amber-50 ">
        {!show ? (
          <div className="hero-content flex-col justify-between items-start lg:flex-row-reverse gap-10">
            <div>
              <h1>Step by step to Signup</h1>
              <ul className="steps steps-vertical w-60">
                <li className="step step-primary">Complete the Form.</li>
                <li className="step step-primary">Check Your email.</li>
                <li className="step step-primary">
                  Click on the Link provided.
                </li>
                <li className="step step-primary">Your account activated</li>
              </ul>
              <div>
                {" "}
                <button className="btn w-full mt-2 mb-2  bg-purple-900 hover:bg-amber-600 text-white">
                  <Link to="/re-active">Re-activate your account</Link>
                </button>
              </div>
            </div>
            <fieldset className="fieldset rounded-box  border w-full  mx-auto pt-2 p-1 ps-2 text-gray-500">
              <legend className="fieldset-legend  text-purple-900 text-4xl">
                Registration
              </legend>
              <form>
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
                <div className="text-amber-600">
                  <ul>
                    {pwdErrors.length > 0 &&
                      pwdErrors.map((pwd) => <li key={pwd}>{pwd}</li>)}
                  </ul>
                </div>
                {spinner ? (
                  <button
                    disabled
                    className="btn w-full mt-2 mb-2 bg-purple-900 text-white"
                  >
                    <span className="loading loading-spinner"></span>
                    Loading
                  </button>
                ) : (
                  <button
                    className="btn w-full mt-2 mb-2  bg-purple-900 hover:bg-amber-600 text-white"
                    disabled={pwdErrors.length !== 0}
                  >
                    Submit
                  </button>
                )}
              </form>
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
      </div>
    </>
  );
};

export default SignIn;
