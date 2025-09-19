import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWomenProducts, createWomenProduct, updateWomenProduct, deleteWomenProduct, fetchMenProducts, createMenProduct, updateMenProduct, deleteMenProduct, fetchKidsProducts, createKidsProduct, updateKidsProduct, deleteKidsProduct } from '../features/products/productSlice';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const womenProducts = useSelector(state => state.products.women);
  const menProducts = useSelector(state => state.products.men);
  const kidsProducts = useSelector(state => state.products.kids);
  const loading = useSelector(state => state.products.loading);
  const error = useSelector(state => state.products.error);

  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: 'Women',
    sub_category: '',
    img: ''
  });
  const [selectedCategory, setSelectedCategory] = useState('Women');

  const getSubCategories = (category) => {
    if (category === 'Women' || category === 'Men') {
      return ['Ethnic Wear', 'Western Wear', 'Formal Wear'];
    } else if (category === 'Kids') {
      return ['Girls', 'Boys'];
    }
    return [];
  };

  useEffect(() => {
    dispatch(fetchWomenProducts());
    dispatch(fetchMenProducts());
    dispatch(fetchKidsProducts());
  }, [dispatch]);

  // Map backend's subCategory to sub_category for frontend usage
  const productsRaw = selectedCategory === 'Women' ? womenProducts : selectedCategory === 'Men' ? menProducts : kidsProducts;
  const products = productsRaw.map(product => ({
    ...product,
    sub_category: product.subCategory || ''
  }));

  const handleAddProduct = async () => {
    if (editingProduct) {
      if (selectedCategory === 'Women') {
        await dispatch(updateWomenProduct({ id: editingProduct.id, data: newProduct }));
      } else if (selectedCategory === 'Men') {
        await dispatch(updateMenProduct({ id: editingProduct.id, data: newProduct }));
      } else if (selectedCategory === 'Kids') {
        await dispatch(updateKidsProduct({ id: editingProduct.id, data: newProduct }));
      }
      setEditingProduct(null);
    } else {
      if (selectedCategory === 'Women') {
        await dispatch(createWomenProduct(newProduct));
      } else if (selectedCategory === 'Men') {
        await dispatch(createMenProduct(newProduct));
      } else if (selectedCategory === 'Kids') {
        await dispatch(createKidsProduct(newProduct));
      }
    }
    setNewProduct({
      name: '',
      description: '',
      price: '',
      stock: '',
      category: '',
      sub_category: '',
      img: ''
    });
    setShowAddForm(false);
  };

  const handleDelete = async (id) => {
    if (selectedCategory === 'Women') {
      await dispatch(deleteWomenProduct(id));
    } else if (selectedCategory === 'Men') {
      await dispatch(deleteMenProduct(id));
    } else if (selectedCategory === 'Kids') {
      await dispatch(deleteKidsProduct(id));
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      stock: product.stock || '',
      category: product.category || 'Women',
      sub_category: product.sub_category || '',
      img: product.img || ''
    });
    setSelectedCategory(product.category || 'Women');
    setShowAddForm(true);
  };

  const handleStatusChange = (orderId, newStatus) => {
    alert(`Order ${orderId} status changed to ${newStatus}`);
  };

  // Add this handler inside your AdminDashboard component, after useState hooks:
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    // You may want to show a loading spinner here
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("http://localhost:8083/api/upload/image", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setNewProduct({ ...newProduct, img: data.url });
      } else {
        alert("Image upload failed");
      }
    } catch (err) {
      alert("Image upload failed: " + err.message);
    }
  };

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

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-200 p-4 flex flex-col shadow-lg fixed top-0 left-0 h-full z-50 overflow-auto">
        <div className="mb-4 font-semibold text-blue-700 text-xl px-4 py-4 whitespace-nowrap">OnlineRetail</div>
        {/* Buttons grouped with space-y-2 for spacing */}
        <div className="flex flex-col space-y-2">
          <button
            className="w-full bg-blue-600 px-4 py-2 rounded text-white font-medium hover:bg-blue-700 transition whitespace-nowrap"
            onClick={() => {
              setShowAddForm(true);
              setEditingProduct(null);
              setNewProduct({
                name: '',
                description: '',
                price: '',
                stock: '',
                category: 'Women',
                sub_category: '',
                img: ''
              });
              setSelectedCategory('Women');
            }}
          >
            Add Products
          </button>
          <button
            className="w-full bg-blue-600 px-4 py-2 rounded text-white font-medium hover:bg-blue-700 transition whitespace-nowrap"
            onClick={() => setShowAddForm(false)}
          >
            View Products
          </button>
        </div>
      </aside>
      {/* Main content */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 bg-white shadow-sm sticky top-0 z-20 overflow-hidden">
          {/* Left: App Name */}
          <div className="text-xl font-semibold text-blue-600 whitespace-nowrap">OnlineRetail</div>
          {/* Right: Buttons + Profile Image */}
          <div className="flex items-center space-x-4 whitespace-nowrap">
            {/* Buttons */}
            <div className="flex space-x-2">
              <button
                className="bg-blue-600 rounded px-4 py-2 text-white hover:bg-blue-700 transition whitespace-nowrap"
                onClick={() => setShowProfileEdit(true)}
              >
                Edit Profile
              </button>
              <button
                className="bg-blue-600 rounded px-4 py-2 text-white hover:bg-blue-700 transition whitespace-nowrap"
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
        {/* Content: Category Cards */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto mb-6 flex space-x-4">
            {['Women', 'Men', 'Kids'].map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded shadow ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
                  }`}
                onClick={() => {
                  setSelectedCategory(category);
                  setNewProduct(prev => ({ ...prev, category: category, sub_category: '' }));
                }}
              >
                {category}
              </button>
            ))}
          </div>
          {/* Add/Edit Product Form */}
          {showAddForm && (
            <div className="max-w-4xl mx-auto mb-6 p-4 bg-white rounded shadow">
              <h3 className="mb-4 font-semibold">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddProduct();
                }}
              >
                <div className="mb-2">
                  <label className="block mb-1">Name</label>
                  <input
                    type="text"
                    className="border rounded px-2 py-1 w-full"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-2">
                  <label className="block mb-1">Description</label>
                  <textarea
                    className="border rounded px-2 py-1 w-full"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-2">
                  <label className="block mb-1">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    className="border rounded px-2 py-1 w-full"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-2">
                  <label className="block mb-1">Stock</label>
                  <input
                    type="number"
                    className="border rounded px-2 py-1 w-full"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-2">
                  <label className="block mb-1">Category</label>
                  <select
                    className="border rounded px-2 py-1 w-full"
                    value={newProduct.category}
                    onChange={(e) => {
                      const newCategory = e.target.value;
                      // When category changes, reset sub_category to blank (empty string)
                      setNewProduct({ ...newProduct, category: newCategory, sub_category: '' });
                    }}
                  >
                    <option value="">Select Category</option>
                    {['Women', 'Men', 'Kids'].map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-2">
                  <label className="block mb-1">Sub Category</label>
                  <select
                    className="border rounded px-2 py-1 w-full"
                    value={newProduct.sub_category}
                    onChange={(e) => setNewProduct({ ...newProduct, sub_category: e.target.value })}
                  >
                    <option value="">Select Sub Category</option>
                    {getSubCategories(newProduct.category).map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-2">
                  <label className="block mb-1">Product Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="border rounded px-2 py-1 w-full"
                    onChange={handleImageUpload}
                  />
                  {newProduct.img && (
                    <img
                      src={newProduct.img}
                      alt="Preview"
                      className="mt-2 h-24 w-24 object-cover border rounded"
                    />
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  >
                    {editingProduct ? 'Update' : 'Add'}
                  </button>
                  <button
                    type="button"
                    className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
                    onClick={() => setShowAddForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
          {/* Product Table */}
          <div className="bg-white p-4 rounded shadow-md max-w-4xl mx-auto">
            <h3 className="font-semibold mb-4">{selectedCategory} Products</h3>
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-600">{error}</p>}
            <table className="w-full border-collapse border border-gray-300 rounded">
              <thead>
                <tr className="bg-gray-50 text-sm font-medium text-gray-700">
                  <th className="border px-2 py-1">Name</th>
                  <th className="border px-2 py-1">Description</th>
                  <th className="border px-2 py-1">Price</th>
                  <th className="border px-2 py-1">Stock</th>
                  <th className="border px-2 py-1">Category</th>
                  <th className="border px-2 py-1">Sub Category</th>
                  <th className="border px-2 py-1">Image</th>
                  <th className="border px-2 py-1">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products && products.length > 0 ? (
                  products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 text-sm">
                      <td className="border px-2 py-1">{product.name}</td>
                      <td className="border px-2 py-1">{product.description}</td>
                      <td className="border px-2 py-1">${product.price}</td>
                      <td className="border px-2 py-1">{product.stock}</td>
                      <td className="border px-2 py-1">{product.category}</td>
                      <td className="border px-2 py-1">{product.sub_category}</td>
                      <td className="border px-2 py-1">
                        {product.img ? <img src={product.img} alt={product.name} className="w-10 h-10 object-cover" /> : 'N/A'}
                      </td>
                      <td className="border px-2 py-1 flex items-center space-x-2">
                        <button
                          className="bg-yellow-400 px-2 py-1 rounded hover:bg-yellow-500 transition"
                          onClick={() => handleEdit(product)}
                        >
                          Update
                        </button>
                        <button
                          className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-4">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {/* Existing User Orders Table */}
          <div className="bg-white p-4 rounded shadow-md max-w-4xl mx-auto mt-8">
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
