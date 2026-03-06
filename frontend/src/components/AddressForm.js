import React, { useState, useEffect } from 'react';
import { addressAPI } from '../services/api';
import '../App.css';

const AddressForm = ({ address, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    full_address: '',
    phone_number: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (address) {
      setFormData({
        title: address.title || '',
        full_address: address.full_address || '',
        phone_number: address.phone_number || '',
      });
    }
  }, [address]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (address) {
        await addressAPI.update(address.id, formData);
      } else {
        await addressAPI.create(formData);
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {address ? 'Manzilni tahrirlash' : 'Yangi manzil'}
          </h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nomi *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>To'liq manzil *</label>
            <textarea
              name="full_address"
              value={formData.full_address}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label>Telefon raqami *</label>
            <input
              type="tel"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              required
            />
          </div>

          <div className="card-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saqlanmoqda...' : address ? 'Yangilash' : 'Yaratish'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Bekor qilish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddressForm;

