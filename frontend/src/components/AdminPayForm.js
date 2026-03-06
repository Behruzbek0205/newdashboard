import React, { useState, useEffect } from 'react';
import { adminPayAPI } from '../services/api';
import '../App.css';

const AdminPayForm = ({ card, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    card_number: '',
    month: '',
    cvv: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (card) {
      setFormData({
        card_number: card.card_number || '',
        month: card.month || '',
        cvv: card.cvv || '',
      });
    }
  }, [card]);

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
      if (card) {
        await adminPayAPI.update(card.id, formData);
      } else {
        await adminPayAPI.create(formData);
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
            {card ? 'Kartani tahrirlash' : 'Yangi to\'lov kartasi'}
          </h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Karta raqami *</label>
            <input
              type="text"
              name="card_number"
              value={formData.card_number}
              onChange={handleChange}
              placeholder="1111222233334444"
              maxLength="16"
              required
            />
          </div>

          <div className="form-group">
            <label>Oy/Yil (MMYY) *</label>
            <input
              type="text"
              name="month"
              value={formData.month}
              onChange={handleChange}
              placeholder="1204"
              maxLength="4"
              required
            />
          </div>

          <div className="form-group">
            <label>CVV *</label>
            <input
              type="text"
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              placeholder="893"
              maxLength="3"
              required
            />
          </div>

          <div className="card-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saqlanmoqda...' : card ? 'Yangilash' : 'Yaratish'}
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

export default AdminPayForm;

