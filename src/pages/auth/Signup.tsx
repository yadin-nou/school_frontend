import React from "react";
import Carousel from "../homepage/Carousel";
import useFormHook from "../../hooks/useFormHook";

const Signup = () => {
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
      type: "text",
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
  return (
    <>
      <div className="hero bg-amber-50 ">
        <div className="hero-content flex-col justify-between items-start lg:flex-row-reverse gap-10">
          <div>
            <h1>Step by step to Signup</h1>
            <ul className="steps steps-vertical w-60">
              <li className="step step-primary">Complete the Form.</li>
              <li className="step step-primary">Check Your email.</li>
              <li className="step step-primary">Click on the Link provided.</li>
              <li className="step step-primary">Your account activated</li>
            </ul>
          </div>
          <fieldset className="fieldset rounded-box  border w-full  mx-auto pt-2 p-1 ps-2 text-gray-500">
            <legend className="fieldset-legend  text-purple-900 text-4xl">
              Registration
            </legend>
            <form>
              {formSignup.map((fm) => (
                <div>
                  <label className="label">{fm.label}</label>
                  <br />
                  <input
                    type={fm.type}
                    className="input text-gray-900 w-md"
                    placeholder={fm.placeholder}
                    required={fm.required}
                    name={fm.name}
                    value={fm.value}
                  />
                </div>
              ))}
            </form>
          </fieldset>
        </div>
      </div>
    </>
  );
};

export default Signup;
