import React, { useState } from 'react';
export default function AdminDashboard() {
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  // Dummy data for user orders
  const userOrder = {
    userName: "John Doe",
    orders: [
      {
        orderId: "O1",
        category: "Category A",
        price: 100,
        status: "Pending",
        productImage: "https://via.placeholder.com/50",
        productId: "P1001",
        productName: "Sample Product 1",
      },
      {
        orderId: "O2",
        category: "Category B",
        price: 150,
        status: "Shipped",
        productImage: "https://via.placeholder.com/50",
        productId: "P1002",
        productName: "Sample Product 2",
      },
    ],
  };
  const handleStatusChange = (orderId, newStatus) => {
    alert(`Order ${orderId} status changed to ${newStatus}`);
  };
  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-200 p-4 flex flex-col shadow-lg fixed top-0 left-0 h-full z-50">
        <div className="mb-4 font-semibold text-blue-700 text-xl px-10 py-4">OnlineRetail</div>
        {/* Buttons grouped with space-y-2 for spacing */}
        <div className="flex flex-col">
  <button className="w-full mb-2 bg-blue-600 px-10 py-2 rounded text-white font-medium hover:bg-blue-700 transition">
    Add Products
  </button>
  <button className="w-full mb-2 bg-blue-600 px-10 py-2 rounded text-white font-medium hover:bg-blue-700 transition">
    View Products
  </button>
  <button className="w-full bg-blue-600 px-10 py-2 rounded text-white font-medium hover:bg-blue-700 transition">
    User
  </button>
</div>
      </aside>
      {/* Main content */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 bg-white shadow-sm sticky top-0 z-20">
          {/* Left: App Name */}
          <div className="text-xl font-semibold text-blue-600"></div>
          {/* Right: Buttons + Profile Image */}
          <div className="flex items-center space-x-4">
            {/* Buttons */}
            <div className="flex space-x-2">
              <button
                className="bg-blue-600 rounded px-4 py-2 text-white hover:bg-blue-700 transition"
                onClick={() => setShowProfileEdit(true)}
              >
                Edit Profile
              </button>
              <button
                className="bg-blue-600 rounded px-4 py-2 text-white hover:bg-blue-700 transition"
                onClick={() => alert("Logout")}
              >
                Logout
              </button>
            </div>
            {/* Profile Picture (Circular) */}
            <div className="ml-4 w-10 h-10 flex-shrink-0">
              <img
                src="https://via.placeholder.com/50"
                alt="Profile"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>
        {/* Content: User Orders Table */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="bg-white p-4 rounded shadow-md max-w-4xl mx-auto">
            <h3 className="font-semibold mb-4">User Orders</h3>
            <table className="w-full border-collapse border border-gray-300 rounded">
              <thead>
                <tr className="bg-gray-50 text-sm font-medium text-gray-700">
                  <th className="border px-2 py-1">User Name</th>
                  <th className="border px-2 py-1">Order ID</th>
                  <th className="border px-2 py-1">Category</th>
                  <th className="border px-2 py-1">Price</th>
                  <th className="border px-2 py-1">Status</th>
                  <th className="border px-2 py-1">Actions</th>
                </tr>
              </thead>
              <tbody>
                {userOrder.orders.map((order) => (
                  <tr key={order.orderId} className="hover:bg-gray-50 text-sm">
                    <td className="border px-2 py-1">{userOrder.userName}</td>
                    <td className="border px-2 py-1">{order.orderId}</td>
                    <td className="border px-2 py-1">{order.category}</td>
                    <td className="border px-2 py-1">${order.price}</td>
                    <td className="border px-2 py-1">{order.status}</td>
                    <td className="border px-2 py-1 flex items-center space-x-2">
                      <select
                        className="border px-2 py-1 rounded"
                        defaultValue={order.status}
                        onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                      >
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}