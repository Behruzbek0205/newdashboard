import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import ProductForm from '../components/ProductForm';
import '../App.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Mahsulotlarni yuklashda xatolik yuz berdi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu mahsulotni o\'chirishni xohlaysizmi?')) {
      try {
        await productAPI.delete(id);
        setSuccess('Mahsulot muvaffaqiyatli o\'chirildi');
        fetchProducts();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Mahsulotni o\'chirishda xatolik yuz berdi');
        setTimeout(() => setError(null), 3000);
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingProduct(null);
    setSuccess('Amal muvaffaqiyatli bajarildi');
    fetchProducts();
    setTimeout(() => setSuccess(null), 3000);
  };

  if (loading) {
    return <div className="loading">Yuklanmoqda...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Mahsulotlar</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          + Yangi Mahsulot
        </button>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      <div className="card-grid">
        {products.length === 0 ? (
          <p>Mahsulotlar topilmadi</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="card">
              {product.image && (
                <img
                  src={product.image}
                  alt={product.title}
                  className="card-image"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                  }}
                />
              )}
              <h3 className="card-title">{product.title}</h3>
              <p className="card-price">{product.price} so'm</p>
              <div className="card-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => handleEdit(product)}
                >
                  Tahrirlash
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(product.id)}
                >
                  O'chirish
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Products;

