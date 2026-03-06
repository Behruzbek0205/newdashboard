import React, { useState, useEffect } from 'react';
import { addressAPI } from '../services/api';
import AddressForm from '../components/AddressForm';
import '../App.css';

const Addresses = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      const response = await addressAPI.getAll();
      setAddresses(response.data);
      setError(null);
    } catch (err) {
      setError('Manzillarni yuklashda xatolik yuz berdi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingAddress(null);
    setShowForm(true);
  };

  const handleEdit = (address) => {
    setEditingAddress(address);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu manzilni o\'chirishni xohlaysizmi?')) {
      try {
        await addressAPI.delete(id);
        setSuccess('Manzil muvaffaqiyatli o\'chirildi');
        fetchAddresses();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Manzilni o\'chirishda xatolik yuz berdi');
        setTimeout(() => setError(null), 3000);
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingAddress(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingAddress(null);
    setSuccess('Amal muvaffaqiyatli bajarildi');
    fetchAddresses();
    setTimeout(() => setSuccess(null), 3000);
  };

  if (loading) {
    return <div className="loading">Yuklanmoqda...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Manzillar</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          + Yangi Manzil
        </button>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {showForm && (
        <AddressForm
          address={editingAddress}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      <div className="card-grid">
        {addresses.length === 0 ? (
          <p>Manzillar topilmadi</p>
        ) : (
          addresses.map((address) => (
            <div key={address.id} className="card">
              <h3 className="card-title">{address.title}</h3>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Manzil:</strong> {address.full_address}
              </p>
              <p style={{ marginBottom: '1rem' }}>
                <strong>Telefon:</strong> {address.phone_number}
              </p>
              <div className="card-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => handleEdit(address)}
                >
                  Tahrirlash
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(address.id)}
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

export default Addresses;

