import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import userReducer from '../features/users/userSlice'
import productReducer from '../features/products/productSlice'
import orderReducer from '../features/orders/orderSlice'
import categoryReducer from '../features/categories/categorySlice'

export default configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    products: productReducer,
    orders: orderReducer,
    categories: categoryReducer
  }
})