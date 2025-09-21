import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../features/products/productAPI";

// Helper for date formatting
function formatDate(dt) {
  return new Date(dt).toLocaleString();
}

// Fetch order details from your backend
async function fetchOrder(orderId, userId) {
  const res = await fetch(`http://localhost:8010/api/orders/${orderId}`, {
    headers: { "X-User-Id": userId }
  });
  if (!res.ok) throw new Error("Could not fetch order");
  return res.json();
}

export default function OrderDetail() {
  const { orderId } = useParams();
  const userId = "123"; // Replace with actual user logic if needed
  const [order, setOrder] = useState(null);
  const [productMap, setProductMap] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch order and products once
  useEffect(() => {
    setLoading(true);
    fetchOrder(orderId, userId)
      .then(async (data) => {
        setOrder(data);
        // Fetch product data for all items
        const map = {};
        for (const item of data.items) {
          map[item.productId] = await getProductById(item.productId);
        }
        setProductMap(map);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <div className="max-w-xl mx-auto mt-20 bg-white shadow rounded-lg p-8 text-center">
        Loading...
      </div>
    );
  }
  if (!order) {
    return (
      <div className="max-w-xl mx-auto mt-20 bg-white shadow rounded-lg p-8 text-center">
        Order not found.
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-12 bg-white shadow rounded-lg p-8">
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-pink-700 mb-1">
          Order #{order.orderId}
        </h2>
        <span className={`text-xs px-3 py-1 rounded capitalize
          ${order.status === "PENDING" ? "bg-yellow-100 text-yellow-700"
            : order.status === "APPROVED" ? "bg-green-100 text-green-700"
            : order.status === "SHIPPED" ? "bg-blue-100 text-blue-700"
            : order.status === "DELIVERED" ? "bg-gray-100 text-gray-700"
            : order.status === "RETURN_REQUESTED" ? "bg-pink-100 text-pink-600"
            : order.status === "CANCELLED" ? "bg-gray-300 text-gray-500"
            : "bg-gray-200 text-gray-500"
          }`}>
          {order.status.replace("_", " ")}
        </span>
        <div className="text-xs mt-2 text-gray-700">
          Placed on: {formatDate(order.createdAt)}
        </div>
      </div>
      <div className="mb-6">
        <div className="font-semibold mb-1 text-gray-800">Shipping Address</div>
        <div className="text-sm text-gray-600 pl-1">{order.address}</div>
        <div className="text-sm text-gray-600 pl-1 mt-1">
          <span className="font-semibold">Phone:</span> {order.phoneNumber}
        </div>
      </div>
      <div>
        <div className="font-semibold mb-2 text-gray-800">Order Items</div>
        <div>
          {order.items.map((item, idx) => {
            const prod = productMap[item.productId];
            return (
              <div
                key={item.productId}
                className="flex items-center gap-4 mb-4 border rounded hover:bg-pink-50 transition cursor-pointer p-3"
                onClick={() => navigate(`/product/${item.productId}`)}
                title={`View ${prod?.name || "Product"}`}
              >
                {/* Product Image */}
                <div className="w-20 h-20 flex-shrink-0">
                  <img
                    src={prod?.img || "https://via.placeholder.com/100x120?text=No+Image"}
                    alt={prod?.name || "Product"}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                {/* Info */}
                <div className="flex-1">
                  <div className="font-semibold text-pink-700">{prod?.name || "Product"}</div>
                  <div className="text-xs text-gray-500">{prod?.description?.slice(0, 60)}</div>
                  <div className="text-xs text-gray-400 mt-1">{prod?.category}</div>
                </div>
                {/* Quantity only (no per-item price shown) */}
                <div className="mr-5 flex flex-col items-end justify-center">
                  <div className="font-bold text-blue-700 mb-2">
                    Qty: <span className="pl-1">{item.quantity}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-7 border-t pt-5 flex flex-col items-end">
        <div className="font-bold text-xl text-pink-700">
          Total: ₹
          {order.totalAmount != null
            ? Number(order.totalAmount).toFixed(2)
            : "0.00"}
        </div>
        <div className="mt-4">
          {order.canCancel && (
            <span className="inline-block bg-red-600 text-white px-4 py-2 rounded">Can Cancel</span>
          )}
          {order.canReturn && (
            <span className="inline-block bg-pink-600 text-white px-4 py-2 rounded ml-4">Can Return</span>
          )}
        </div>
      </div>
    </div>
  );
}