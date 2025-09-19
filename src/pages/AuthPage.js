// src/pages/AuthPage.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { login, register as registerUser, fetchProfile } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [tab, setTab] = useState("login"); // login/signup
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, loading } = useSelector((state) => state.auth);

  const {
    register: formRegister,
    handleSubmit,
    reset,
  } = useForm();

  // handles both login and register
  const onSubmit = async (data) => {
    if (tab === "login") {
      const res = await dispatch(login(data));
      if (res.meta.requestStatus === "fulfilled") {
        await dispatch(fetchProfile());
        navigate("/");
      }
    } else {
      const res = await dispatch(registerUser(data));
      if (res.meta.requestStatus === "fulfilled") {
        reset();
        setTab("login");
      }
    }
  };

  // back button (go back or go home)
  const handleBack = () => {
    if (window.history.length <= 2) navigate("/");
    else navigate(-1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-2">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg">
        {/* Offer Banner */}
        <div className="w-full mb-3">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.HD6x8eRXzL5h5wOzT8vLAQHaEK?w=259&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
            alt="Offer Banner"
            className="rounded-t-xl w-full"
          />
        </div>
        {/* Auth Form */}
        <div className="px-6 pb-6 pt-2">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="text-gray-500 hover:text-pink-600 mb-3 block font-medium text-sm"
          >
            ← Back
          </button>

          {/* Tabs */}
          <div className="flex items-center mb-6">
            <button
              className={`text-lg font-semibold mr-4 pb-1 transition border-b-2 ${tab === "login" ? "text-pink-600 border-pink-600" : "text-gray-500 border-transparent"}`}
              onClick={() => setTab("login")}
              type="button"
            >
              Login
            </button>
            <span className="text-gray-400">|</span>
            <button
              className={`text-lg font-semibold ml-4 pb-1 transition border-b-2 ${tab === "signup" ? "text-pink-600 border-pink-600" : "text-gray-500 border-transparent"}`}
              onClick={() => setTab("signup")}
              type="button"
            >
              Signup
            </button>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Input fields */}
            {tab === "signup" && (
              <div>
                <input
                  placeholder="Name"
                  {...formRegister("name", { required: true })}
                  required
                  className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-pink-500 focus:outline-none"
                />
              </div>
            )}

            {/* Use mobile number field as main field, but you can adjust to email as per need */}
            <div>
              <div className="flex items-center bg-gray-50 border border-gray-300 rounded">
                {/* <span className="px-2 text-gray-400 text-base">+91</span> */}
                {/* <input
                  type="text"
                  placeholder="Mobile Number"
                  {...formRegister("mobile", { required: true, minLength: 10, maxLength: 10, pattern: /^[0-9]{10}$/ })}
                  required
                  className="w-full bg-transparent px-2 py-2 outline-none text-gray-600"
                  minLength={10}
                  maxLength={10}
                  pattern="\d{10}"
                  inputMode="numeric"
                /> */}
                <input
                  placeholder="Email"
                  type="email"
                  {...formRegister("email", { required: true })}
                  required
                  className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-pink-500 focus:outline-none"
                />
              </div>
            </div>

            {/* {tab === "signup" && (
              <div>
                <input
                  placeholder="Email"
                  type="email"
                  {...formRegister("email", { required: true })}
                  required
                  className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-pink-500 focus:outline-none"
                />
              </div>
            )} */}

            <div>
              <input
                type="password"
                placeholder="Password"
                {...formRegister("password", { required: true })}
                required
                className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-pink-500 focus:outline-none"
              />
            </div>

            {tab === "signup" && (
              <div>
                <input
                  placeholder="Address"
                  {...formRegister("address", { required: true })}
                  required
                  className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-pink-500 focus:outline-none"
                />
              </div>
            )}

            {/* Terms/conditions */}
            <div className="flex items-center">
              <input type="checkbox" required className="mr-2" />
              <span className="text-xs text-gray-600">
                By continuing, I agree to the&nbsp;
                <a href="#" className="text-pink-600 underline">Terms of Use</a> &amp;&nbsp;
                <a href="#" className="text-pink-600 underline">Privacy Policy</a>
                &nbsp;and I am above 18 years old.
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-700 text-white py-2 rounded font-semibold hover:bg-pink-600 transition disabled:opacity-70"
            >
              {loading
                ? (tab === "login" ? "Logging in..." : "Creating account...")
                : (tab === "login" ? "Login" : "Register")}
            </button>
            {error && (
              <div className="text-sm text-red-700 bg-red-100 border border-red-300 rounded p-2 text-center">
                {error}
              </div>
            )}
          </form>

          {/* Switch */}
          <div className="mt-5 flex justify-between items-center text-sm">
            <button
              className="text-pink-600 font-semibold hover:underline"
              onClick={() => setTab(tab === "login" ? "signup" : "login")}
              type="button"
            >
              {tab === "login"
                ? "Don't have an account? Signup"
                : "Already have an account? Login"}
            </button>
            <span>
              Have trouble logging in? <a href="#" className="text-pink-600 font-semibold">Get help</a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}