// import React from 'react'
// import { useNavigate } from 'react-router-dom'

// export default function AuthModal({ onClose }) {
//   const navigate = useNavigate()
//   return (
//     <div className="fixed inset-0 z-30 bg-black bg-opacity-40 flex items-center justify-center">
//       <div className="bg-white min-w-[350px] rounded-xl shadow-lg p-8 flex flex-col items-center">
//         <h3 className="text-xl font-semibold text-blue-600 mb-4 text-center">
//           Sign in or create your account to shop and save your profile!
//         </h3>
//         <div className="flex gap-4 mt-2">
//           <button
//             onClick={() => { navigate('/login'); onClose(); }}
//             className="bg-blue-600 text-white px-5 py-2 rounded font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//           >
//             Login / Register
//           </button>
//           <button
//             onClick={onClose}
//             className="bg-gray-200 text-gray-700 px-5 py-2 rounded font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
//           >
//             Maybe later
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }


import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function AuthModal({ onClose }) {
  const navigate = useNavigate()
  
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white min-w-[400px] max-w-md rounded-3xl shadow-2xl p-8 relative animate-slideUp">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>

        {/* Icon */}
        <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg">
          <svg width="32" height="32" fill="white" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
          </svg>
        </div>

        {/* Content */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">
          Welcome Back!
        </h3>
        <p className="text-gray-600 text-center mb-8 leading-relaxed">
          Sign in or create your account to shop and save your profile!
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => { navigate('/login'); onClose(); }}
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3.5 rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
          >
            Login / Register
          </button>
          <button
            onClick={onClose}
            className="bg-gray-100 text-gray-700 px-6 py-3.5 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  )
}
