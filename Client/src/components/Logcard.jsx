import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { IoIosMail, IoIosLock } from "react-icons/io";
import { IoMdEyeOff, IoMdEye } from "react-icons/io";
import { IoPersonCircleSharp } from "react-icons/io5";
import { alertContext, formContext } from "../App";
import validate from "../Functions/Validate";

const Logcard = () => {
  const { handleAlert } = useContext(alertContext);
  const { form, setForm } = useContext(formContext);
  const [eye, setEye] = useState(false);
  const [errors, setErrors] = useState({});
  const negative = useNavigate();

  const handleEye = () => {
    setEye((prevEye) => !prevEye);
  };

  const handleForm = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      negative("/home");
    }
  };

  return (
    <>
   
      <section className="bg-slate-50 w-full flex justify-center items-center py-15 mt-20">
        <form onSubmit={handleSubmit} className="w-full max-w-md md:max-w-lg bg-white shadow-xl px-6 md:px-10 py-8 rounded-lg">
          {/* Heading */}
          <h2 className="text-center text-2xl md:text-3xl font-bold text-orange mb-6">
            Login
          </h2>

          {/* Username */}
          <div className="flex items-center mt-4 ring-1 ring-gray-400 gap-2 bg-gray-50 px-3 py-2 rounded-full">
            <span className="text-lg text-orange bg-gray-50">
              <IoPersonCircleSharp />
            </span>
            <input
              type="text"
              name="username"
              placeholder="Enter your Name"
              className="bg-gray-50 text-gray-500 outline-none w-full"
              value={form.username}
              onChange={handleForm}
            />
          </div>
          <p className="ml-4 text-sm text-red-600">{errors.username}</p>

          {/* Email */}
          <div className="flex items-center mt-4 ring-1 ring-gray-400 gap-2 bg-gray-50 px-3 py-2 rounded-full">
            <span className="text-lg text-orange bg-gray-50">
              <IoIosMail />
            </span>
            <input
              type="email"
              name="email"
              placeholder="Enter Email Address"
              className="bg-gray-50 text-gray-500 outline-none w-full"
              value={form.email}
              onChange={handleForm}
            />
          </div>
          <p className="ml-4 text-sm text-red-600">{errors.email}</p>

          {/* Password */}
          <div className="flex items-center mt-4 ring-1 ring-gray-400 gap-2 bg-gray-50 px-3 py-2 rounded-full">
            <span className="text-lg text-orange bg-gray-50">
              <IoIosLock />
            </span>
            <input
              type={eye ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="bg-gray-50 text-gray-500 outline-none w-full"
              value={form.password}
              onChange={handleForm}
            />
            <span
              onClick={handleEye}
              className="text-lg text-orange bg-gray-50 cursor-pointer"
            >
              {eye ? <IoMdEye /> : <IoMdEyeOff />}
            </span>
          </div>
          <p className="ml-4 text-sm text-red-600">{errors.password}</p>

          {/* Submit Button */}
          <button
            type="submit"
            onClick={handleAlert}
            className="w-full mt-6 text-white font-semibold bg-orange px-3 py-2 rounded-full"
          >
            Login
          </button>

          <p className="text-center mt-3 cursor-pointer text-gray-400 text-sm font-semibold">
          
            <a href="/forget">Forgot your Password?</a>
          </p>
        </form>
      </section>
    </>
  );
};

export default Logcard;
