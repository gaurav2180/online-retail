import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProfile } from '../features/auth/authSlice'
import { useForm } from 'react-hook-form'

export default function Profile() {
  const { user, loading, error } = useSelector(s => s.auth)
  const dispatch = useDispatch()
  const { register, handleSubmit, reset } = useForm()

  // Fetch profile ONCE when the component mounts
  useEffect(() => {
    dispatch(fetchProfile())
  }, [dispatch])

  // Reset form whenever 'user' is loaded/fetched
  useEffect(() => {
    if (user) reset(user)
  }, [user, reset])

  const onSubmit = async data => {
    alert("Profile update not implemented here, add API call in Redux!")
  }

  return (
    <div className="max-w-sm mx-auto mt-10 bg-white shadow rounded-lg p-8">
      <h2 className="mb-5 text-2xl font-semibold text-blue-600 text-center">Your Profile</h2>
      {loading && <div className="text-center text-gray-500">Loading...</div>}
      {error && (
        <div className="text-sm text-red-700 bg-red-100 border border-red-300 mb-4 rounded p-2 text-center">
          {error}
        </div>
      )}
      {!loading && user && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <input
              {...register("name")}
              placeholder="Name"
              className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <input
              {...register("email")}
              placeholder="Email"
              disabled
              className="block w-full px-4 py-2 border border-gray-200 bg-gray-100 rounded"
            />
          </div>
          <div>
            <input
              {...register("address")}
              placeholder="Address"
              className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <input
              type="password"
              {...register("password")}
              placeholder="New password"
              className="block w-full px-4 py-2 border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700 transition"
          >
            Update Profile
          </button>
        </form>
      )}
    </div>
  )
}