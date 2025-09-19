import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchWomenCategories,
  fetchMenCategories,
  fetchKidsCategories,
  createWomenCategory,
  updateWomenCategory,
  deleteWomenCategory,
  createMenCategory,
  updateMenCategory,
  deleteMenCategory,
  createKidsCategory,
  updateKidsCategory,
  deleteKidsCategory,
} from '../../features/categories/categorySlice';

export default function CategoryMgmt() {
  const dispatch = useDispatch();
  const { women, men, kids, status, error } = useSelector((state) => state.categories);
  const [activeTab, setActiveTab] = useState('women');
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '' });

  useEffect(() => {
    if (activeTab === 'women') dispatch(fetchWomenCategories());
    else if (activeTab === 'men') dispatch(fetchMenCategories());
    else if (activeTab === 'kids') dispatch(fetchKidsCategories());
  }, [activeTab, dispatch]);

  const getCategories = () => {
    if (activeTab === 'women') return women;
    if (activeTab === 'men') return men;
    return kids;
  };

  const handleAdd = () => {
    setEditingCategory(null);
    setFormData({ name: '' });
    setShowForm(true);
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({ name: category.name });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure?')) {
      if (activeTab === 'women') dispatch(deleteWomenCategory(id));
      else if (activeTab === 'men') dispatch(deleteMenCategory(id));
      else dispatch(deleteKidsCategory(id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCategory) {
      if (activeTab === 'women') dispatch(updateWomenCategory({ id: editingCategory.id, data: formData }));
      else if (activeTab === 'men') dispatch(updateMenCategory({ id: editingCategory.id, data: formData }));
      else dispatch(updateKidsCategory({ id: editingCategory.id, data: formData }));
    } else {
      if (activeTab === 'women') dispatch(createWomenCategory(formData));
      else if (activeTab === 'men') dispatch(createMenCategory(formData));
      else dispatch(createKidsCategory(formData));
    }
    setShowForm(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Category Management</h1>
      <div className="mb-4">
        <button
          className={`px-4 py-2 mr-2 ${activeTab === 'women' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          onClick={() => setActiveTab('women')}
        >
          Women
        </button>
        <button
          className={`px-4 py-2 mr-2 ${activeTab === 'men' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          onClick={() => setActiveTab('men')}
        >
          Men
        </button>
        <button
          className={`px-4 py-2 ${activeTab === 'kids' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          onClick={() => setActiveTab('kids')}
        >
          Kids
        </button>
      </div>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded mb-4"
        onClick={handleAdd}
      >
        Add Category
      </button>
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 bg-gray-100 rounded">
          <input
            type="text"
            placeholder="Category Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="border p-2 mr-2"
            required
          />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mr-2">
            {editingCategory ? 'Update' : 'Add'}
          </button>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </form>
      )}
      {status === 'loading' && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <ul>
        {getCategories().map((cat) => (
          <li key={cat.id} className="flex justify-between items-center p-2 border-b">
            <div>
              <span>{cat.name}</span>
              {cat.subcategories && (
                <ul className="ml-4">
                  {cat.subcategories.map((sub) => (
                    <li key={sub.id}>- {sub.name}</li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <button
                onClick={() => handleEdit(cat)}
                className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(cat.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
