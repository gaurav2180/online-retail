import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function AuthModal({ onClose }) {
  const navigate = useNavigate()
  return (
    <div className="fixed inset-0 z-30 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white min-w-[350px] rounded-xl shadow-lg p-8 flex flex-col items-center">
        <h3 className="text-xl font-semibold text-blue-600 mb-4 text-center">
          Sign in or create your account to shop and save your profile!
        </h3>
        <div className="flex gap-4 mt-2">
          <button
            onClick={() => { navigate('/login'); onClose(); }}
            className="bg-blue-600 text-white px-5 py-2 rounded font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          >
            Login / Register
          </button>
          <button
            onClick={onClose}
            className="bg-gray-200 text-gray-700 px-5 py-2 rounded font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  )
}