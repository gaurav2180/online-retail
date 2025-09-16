import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { login, fetchProfile } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const res = await dispatch(login(data));
    if (res.meta.requestStatus === "fulfilled") {
      const prof = await dispatch(fetchProfile());
      console.log(prof);
      
      if (prof.payload.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        alert("You are not an admin!");
      }
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-20 p-8 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Admin Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="email"
          placeholder="Email"
          {...register("email")}
          className="w-full border p-2 mb-3"
        />
        <input
          type="password"
          placeholder="Password"
          {...register("password")}
          className="w-full border p-2 mb-3"
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}