import { SubmitEvent, useState } from "react";
import useFormHook from "../../hooks/useFormHook";
import { signupNewUserAction } from "../../features/auth/authAction";
import { userObj } from "../../features/auth/authAPI";
import { toast } from "react-toastify";

const Signup = () => {
  const [spinner, setSpinner] = useState(false);
  const [show, setShow] = useState(false);
  type SignupForm = {
    fName: string;
    lName: string;
    email: string;
    phone: string;
    password: string;
    cpassword: string;
  };
  const initial: SignupForm = {
    fName: "",
    lName: "",
    email: "",
    phone: "",
    password: "",
    cpassword: "",
  };
  const { formData, setFormData, pwdErrors, setPwdErrors, handleOnChange } =
    useFormHook<SignupForm>(initial);

  const formSignup = [
    {
      type: "text",
      name: "fName",
      label: "First Name",
      required: true,
      placeholder: "First Name",
      value: formData.fName,
    },
    {
      type: "text",
      name: "lName",
      label: "Last Name",
      required: true,
      placeholder: "Last Name",
      value: formData.lName,
    },
    {
      type: "email",
      name: "email",
      label: "Email",
      required: true,
      placeholder: "Eg: yourname@gmail.com",
      value: formData.email,
    },
    {
      type: "number",
      name: "phone",
      label: "Phone",
      required: true,
      placeholder: "0432xxxxxx",
      value: formData.phone,
    },
    {
      type: "password",
      name: "password",
      label: "Password",
      required: true,
      placeholder: "*******",
      value: formData.password,
    },
    {
      type: "password",
      name: "cpassword",
      label: "Comfirm Password",
      required: true,
      placeholder: "*******",
      value: formData.cpassword,
    },
  ];

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSpinner(true);
    const pendingRes = signupNewUserAction(formData);
    toast.promise(pendingRes, { pending: "Please wait..." });
    const { status, message } = await pendingRes;
    if (status === "error") {
      toast.error(message);
      setSpinner(false);
      setShow(false);
    } else {
      toast.success(message);
      setSpinner(false);
      setFormData(initial);
      setShow(true);
    }
  };

  return (
    <>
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
            </div>
            <fieldset className="fieldset rounded-box  border w-full  mx-auto pt-2 p-1 ps-2 text-gray-500">
              <legend className="fieldset-legend  text-purple-900 text-4xl">
                Registration
              </legend>
              <form onSubmit={handleSubmit}>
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
            <div role="alert" className="alert alert-success">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 shrink-0 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>
                Your account has been added, please check your email to
                activate.
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Signup;
