import React from "react";

const Signup = () => {
  return (
    <>
      <div className="hero bg-amber-50 ">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <fieldset className="fieldset rounded-box  border p-4  text-gray-500">
            <legend className="fieldset-legend  text-purple-900 text-4xl">
              Registration
            </legend>
            <label className="label">Title</label>
            <input
              type="text"
              className="input  text-gray-900 w-md"
              placeholder="My awesome page"
            />

            <label className="label">Slug</label>
            <input
              type="text"
              className="input  text-gray-900 w-md"
              placeholder="my-awesome-page"
            />

            <label className="label">Author</label>
            <input
              type="text"
              className="input w-md  text-gray-900"
              placeholder="Name"
            />
          </fieldset>
        </div>
      </div>
    </>
  );
};

export default Signup;
