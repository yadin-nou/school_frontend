import React, { SubmitEvent, useState } from "react";
import useFormHook from "../../hooks/useFormHook";
import AlertMessage from "../../components/alert/AlertMessage";
import { ReactivateUserAction } from "../../features/auth/authAction";
import { toast } from "react-toastify";

const ReActiveUser = () => {
  const [spinner, setSpinner] = useState(false);
  const [show, setShow] = useState(false);
  type ReActiveForm = {
    email: string;
  };
  const initial: ReActiveForm = {
    email: "",
  };
  const { formData, setFormData, pwdErrors, setPwdErrors, handleOnChange } =
    useFormHook<ReActiveForm>(initial);

  const formSignup = [
    {
      type: "email",
      name: "email",
      label: "Email",
      required: true,
      placeholder: "Eg: yourname@gmail.com",
      value: formData.email,
    },
  ];
  const formClear = {
    email: "",
  };

  const handleOnSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSpinner(true);
    const pendingRs = ReactivateUserAction(formData);
    toast.promise(pendingRs, { pending: "Please wait..." });
    const { status, message } = await pendingRs;
    if (status === "success") {
      setSpinner(false);
      toast.success(message);
      setFormData(formClear);
      setShow(true);
    } else {
      setSpinner(false);
      toast.error(message);
      setShow(false);
    }
  };

  return (
    <div>
      <div className="hero bg-amber-50 ">
        {!show ? (
          <div className="hero-content flex-col justify-between items-start lg:flex-row-reverse gap-10">
            <fieldset className="fieldset rounded-box  border w-full  mx-auto pt-2 p-1 ps-2 text-gray-500">
              <legend className="fieldset-legend  text-purple-900 text-4xl">
                Re-Activate Account
              </legend>
              <form onSubmit={handleOnSubmit}>
                {formSignup.map((fm, k) => (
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
              mgs="Email sent. Please check your email to
                activate."
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ReActiveUser;
