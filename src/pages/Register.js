import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { register as registerUser } from '../features/auth/authSlice'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const { register: formRegister, handleSubmit } = useForm()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { error, loading } = useSelector((state) => state.auth)
  const onSubmit = async data => {
    const res = await dispatch(registerUser(data))
    if (res.meta.requestStatus === 'fulfilled') {
      navigate('/login')
    }
  }
  return (
    <div className="max-w-sm mx-auto mt-10 bg-white shadow rounded-lg p-8">
      <h2 className="mb-5 text-2xl font-semibold text-blue-600 text-center">Create Account</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <input
            placeholder="Name"
            {...formRegister("name")}
            required
            className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <input
            placeholder="Email"
            type="email"
            {...formRegister("email")}
            required
            className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            {...formRegister("password")}
            required
            className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <input
            placeholder="Address"
            {...formRegister("address")}
            required
            className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700 transition disabled:opacity-70"
        >
          {loading ? "Creating account..." : "Register"}
        </button>
        {error && (
          <div className="text-sm text-red-700 bg-red-100 border border-red-300 rounded p-2 text-center">
            {error}
          </div>
        )}
      </form>
      <div className="mt-6 text-center text-gray-600 text-sm">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 underline hover:text-blue-800">
          Login
        </Link>
      </div>
    </div>
  )
}