// import React, { useEffect, useState } from 'react';
// import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
// import { Provider, useDispatch, useSelector } from 'react-redux';
// import store from './app/store';
// import Navbar from './components/Navbar';
// import Sidebar from './components/Sidebar';
// import AuthModal from './components/AuthModal';
// import { fetchProfile } from './features/auth/authSlice';
// import Products from './pages/Products';
// import CategoriesLanding from './pages/CategoriesLanding';
// import Home from './pages/Home';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Profile from './pages/Profile';
// import { Cart } from './pages/Cart';
// import { Orders } from './pages/Orders';
// import ProtectedRoute from './components/ProtectedRoute';
// import AdminDashboard from './pages/admindashboard';
// import AdminLogin from './pages/admin/AdminLogin';
// import { Dashboard } from './pages/admin/Dashboard';
// import Footer from './components/Footer';
// import AuthPage from './pages/AuthPage';
// import ProductDetail from './pages/ProductDetail';
// import PlaceOrder from './pages/PlaceOrder';
// import OrderDetail from './pages/OrderDetail';
// import { WishlistProvider } from "./features/wishlist/WishlistContext";
// import WishlistPage from './pages/WishlistPage';
// import ProtectedAdminRoute from './components/ProtectedAdminRoute'

// function MainLayout() {
//   return (
//     <div style={{ display: 'flex' }}>
//       {/* <Sidebar /> */}
//       <div style={{ flex: 1 }}>
//         <Navbar />
//         <Outlet />
//         <Footer />
//       </div>
//     </div>
//   );
// }
// function App() {
//   const [openModal, setOpenModal] = useState(false);
//   const [modalShown, setModalShown] = useState(false);
//   const token = useSelector((state) => state.auth.token);
//   const dispatch = useDispatch();
//   useEffect(() => {
//     if (token) dispatch(fetchProfile());
//   }, [token, dispatch]);
//   useEffect(() => {
//     if (!token && !modalShown) {
//       const timer = setTimeout(() => {
//         setOpenModal(true);
//         setModalShown(true);
//       }, 20000);
//       return () => clearTimeout(timer);
//     }
//   }, [token, modalShown]);
//   return (
//     <BrowserRouter>
//       {openModal && <AuthModal onClose={() => setOpenModal(false)} />}
//       <Routes>
//         <Route path="/login" element={<AuthPage />} />
//         <Route path="/register" element={<AuthPage />} />
//         <Route path="/admin" element={<AdminLogin />} />
//         <Route path="/admin/dashboard" element={
//             <ProtectedAdminRoute>
//               <Dashboard />
//             </ProtectedAdminRoute>
//           } />
//         <Route element={<MainLayout />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/home" element={<Home />} />
//           <Route path="/categories" element={<CategoriesLanding />} />
//           <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/orders" element={<Orders />} />
//           <Route path="/wishlist" element={<WishlistPage />} />  {/* <-- Route for wishlist */}
//           <Route path="/product/:id" element={<ProductDetail />} />
//           <Route path="/orders/:orderId" element={<OrderDetail />} />
//           <Route path="/products/:category?/:subcategory?" element={<Products />} />
//           <Route path="/place-order" element={<PlaceOrder />} /> 
          
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }
// export default function RootApp() {
//   return (
//     <WishlistProvider>
//       <Provider store={store}>
//         <App />
//       </Provider>
//     </WishlistProvider>
//   ); 
// }

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import store from './app/store'; // ← Your actual store path
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AuthModal from './components/AuthModal';
import { fetchProfile } from './features/auth/authSlice';

// Your existing page imports
import Products from './pages/Products';
import Contact from './pages/Contact'; // or './pages/Contact'

import CategoriesLanding from './pages/CategoriesLanding';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { Cart } from './pages/Cart';
import { Orders } from './pages/Orders';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/admindashboard';
import AdminLogin from './pages/admin/AdminLogin';
import { Dashboard } from './pages/admin/Dashboard';
import Footer from './components/Footer';
import AuthPage from './pages/AuthPage';
import ProductDetail from './pages/ProductDetail';
import PlaceOrder from './pages/PlaceOrder';
import OrderDetail from './pages/OrderDetail';
import WishlistPage from './pages/WishlistPage';
import ProtectedAdminRoute from './components/ProtectedAdminRoute';
import { WishlistProvider } from "./features/wishlist/WishlistContext";

// FIXED MainLayout - ensures footer is always visible
function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-1">
        {/* Sidebar - optional, comment out if not needed */}
        <Sidebar />
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <Outlet />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

function AppContent() {
  const [openModal, setOpenModal] = useState(false);
  const [modalShown, setModalShown] = useState(false);
  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();

  useEffect(() => {
    if (token) dispatch(fetchProfile());
  }, [token, dispatch]);

  useEffect(() => {
    if (!token && !modalShown) {
      const timer = setTimeout(() => {
        setOpenModal(true);
        setModalShown(true);
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [token, modalShown]);

  return (
    <>
      {openModal && <AuthModal onClose={() => setOpenModal(false)} />}
      <Routes>
        {/* Auth routes without layout */}
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdminRoute>
              <Dashboard />
            </ProtectedAdminRoute>
          }
        />
        
        {/* Main routes with Navbar/Footer layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/categories" element={<CategoriesLanding />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/orders/:orderId" element={<OrderDetail />} />
          <Route path="/products/:category?/:subcategory?" element={<Products />} />
          <Route path="/place-order" element={<PlaceOrder />} />
        </Route>
      </Routes>
    </>
  );
}

export default function RootApp() {
  return (
    <Provider store={store}>
      <WishlistProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </WishlistProvider>
    </Provider>
  );
}
