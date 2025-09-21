import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchUserOrders,
  cancelOrderThunk,
  updateOrderStatusThunk
} from '../features/orders/orderSlice';
import { useNavigate } from 'react-router-dom';
import { getProductById } from '../features/products/productAPI';

export const Orders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userId = "123"; // replace with actual from store
  const { orders, loading } = useSelector(state => state.orders);

  // Map orderId -> imgUrl
  const [imgMap, setImgMap] = useState({});

  useEffect(() => {
    dispatch(fetchUserOrders(userId));
  }, [dispatch, userId]);

  // Fetch product image for the first item of each order
  useEffect(() => {
    if (!orders || orders.length === 0) return;
    let mounted = true;
    (async () => {
      const newImgMap = {};
      for (const order of orders) {
        if (order.items && order.items.length > 0) {
          const pid = order.items[0].productId;
          try {
            const prod = await getProductById(pid);
            if (prod && mounted) newImgMap[order.orderId] = prod.img;
          } catch { /* ignore error, leave blank */ }
        }
      }
      if (mounted) setImgMap(newImgMap);
    })();
    return () => { mounted = false; };
  }, [orders]);

  const handleCancel = (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      dispatch(cancelOrderThunk({ orderId, userId }));
    }
  };
  const handleReturn = (orderId) => {
    if (window.confirm("Request return for this order?")) {
      dispatch(updateOrderStatusThunk({ orderId, status: "RETURN_REQUESTED", userId }));
    }
  };
  const formatDate = (dt) => (new Date(dt)).toLocaleString();

  return (
    <div className="max-w-2xl mx-auto mt-12 bg-white shadow rounded-lg p-8">
      <h2 className="text-2xl font-semibold text-blue-600 mb-4 text-center">Your Orders</h2>
      {loading ? (
        <div className="text-center text-gray-500 tracking-wide py-8">
          Loading...
        </div>
      ) : !orders || orders.length === 0 ? (
        <div className="text-center text-gray-500 tracking-wide py-8">
          No orders yet.
        </div>
      ) : (
        <div>
          {orders.map(order => (
            <div
              key={order.orderId}
              className="group flex items-center justify-between border-b py-4 gap-4 relative hover:bg-blue-50 cursor-pointer transition"
              onClick={() => navigate(`/orders/${order.orderId}`)}
            >
              {/* Product Image */}
              <div className="w-20 h-20 flex-shrink-0">
                <img
                  src={imgMap[order.orderId] || "https://via.placeholder.com/100x120?text=No+Image"}
                  alt="Order"
                  className="w-full h-full object-cover rounded"
                />
              </div>
              {/* Main Info */}
              <div className="flex-1 ml-4">
                <div className="font-semibold text-lg flex gap-3 items-center">
                  <span>Order #{order.orderId}</span>
                  {/* Status badge */}
                  <span className={`py-1 px-4 rounded text-xs ml-3 ${
                      order.status === "PENDING" ? "bg-yellow-100 text-yellow-700"
                    : order.status === "APPROVED" ? "bg-green-100 text-green-700"
                    : order.status === "SHIPPED" ? "bg-blue-100 text-blue-700"
                    : order.status === "DELIVERED" ? "bg-gray-100 text-gray-700"
                    : order.status === "RETURN_REQUESTED" ? "bg-pink-100 text-pink-600"
                    : order.status === "CANCELLED" ? "bg-gray-300 text-gray-500"
                    : "bg-gray-200 text-gray-500"
                    }`}>
                    {order.status.replace("_", " ")}
                  </span>
                  {order.status === "SHIPPED" && (
                    <span className="ml-2 inline-block text-blue-600">&#128230; </span>
                  )}
                  {order.status === "RETURN_REQUESTED" && (
                    <span className="ml-2 inline-block text-pink-600 font-semibold">Return Requested</span>
                  )}
                </div>
                <div className="text-xs text-gray-700 mt-1">
                  {formatDate(order.createdAt)}
                </div>
                {/* Cancel or Return buttons */}
                <div className="mt-2">
                  {(order.status === "PENDING" || order.status === "APPROVED") && (
                    <button
                      className="bg-red-600 text-white rounded px-3 py-1 mr-2"
                      onClick={e => { e.stopPropagation(); handleCancel(order.orderId); }}
                    >Cancel</button>
                  )}
                  {order.status === "DELIVERED" && (
                    <button
                      className="bg-pink-600 text-white rounded px-3 py-1"
                      onClick={e => { e.stopPropagation(); handleReturn(order.orderId); }}
                    >Request Return</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}