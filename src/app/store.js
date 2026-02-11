// // import { configureStore } from '@reduxjs/toolkit'
// // import authReducer from '../features/auth/authSlice'
// // import userReducer from '../features/users/userSlice'
// // import productReducer from '../features/products/productSlice'
// // import orderReducer from '../features/orders/orderSlice'
// // import categoryReducer from '../features/categories/categorySlice'

// // export default configureStore({
// //   reducer: {
// //     auth: authReducer,
// //     users: userReducer,
// //     products: productReducer,
// //     orders: orderReducer,
// //     categories: categoryReducer
// //   }
// // })

// import { configureStore } from '@reduxjs/toolkit';
// import authReducer from '../src/features/auth/authSlice';
// import userReducer from '../src/features/users/userSlice';
// import productReducer from '../src/features/products/productSlice';
// import orderReducer from '../src/features/orders/orderSlice';
// import categoryReducer from '../src/features/categories/categorySlice';
// import cartReducer from '../src/features/cart/cartSlice';

// const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     users: userReducer,
//     products: productReducer,
//     orders: orderReducer,
//     categories: categoryReducer,
//     cart: cartReducer,
//   },
// });

// export default store;

import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import userReducer from '../features/users/userSlice';
import productReducer from '../features/products/productSlice';
import orderReducer from '../features/orders/orderSlice';
import categoryReducer from '../features/categories/categorySlice';
import cartReducer from '../features/cart/cartSlice';

export default configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    products: productReducer,
    orders: orderReducer,
    categories: categoryReducer,
    cart: cartReducer,
  },
});
