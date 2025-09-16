import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux'
import store from './app/store'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import AuthModal from './components/AuthModal'
import { fetchProfile } from './features/auth/authSlice'

// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import { Cart } from './pages/Cart'
import { Orders } from './pages/Orders'
import ProtectedRoute from './components/ProtectedRoute'
import ProtectedAdminRoute from './components/ProtectedAdminRoute';
import AdminLogin from './pages/admin/AdminLogin';
import { Dashboard } from './pages/admin/Dashboard';

function MainLayout() {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />
        <Outlet />
      </div>
    </div>
  )
}

// The main App component
function App() {
  // Session Management & 20s modal
  const [openModal, setOpenModal] = useState(false)
  const [modalShown, setModalShown] = useState(false)
  const token = useSelector((state) => state.auth.token)
  const dispatch = useDispatch()

  useEffect(() => {
    // Fetch user profile if token exists
    if (token) dispatch(fetchProfile())
  }, [token, dispatch])

  useEffect(() => {
    if (!token && !modalShown) {
      const timer = setTimeout(() => {
        setOpenModal(true)
        setModalShown(true)
      }, 20000)
      return () => clearTimeout(timer)
    }
  }, [token, modalShown])

  return (
    <BrowserRouter>
      {openModal && <AuthModal onClose={() => setOpenModal(false)} />}
      <Routes>
        {/* Route for login & register (open) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdminRoute>
              <Dashboard />
            </ProtectedAdminRoute>
          }
        />
        {/* Main layout with navbar/sidebar */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={
            <ProtectedRoute><Profile /></ProtectedRoute>
          } />
          <Route path="/cart" element={
            <Cart />
          } />
          <Route path="/orders" element={
            <Orders />
          } />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default function RootApp() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  )
}