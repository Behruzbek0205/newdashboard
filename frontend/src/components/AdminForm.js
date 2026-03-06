import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import '../App.css';

const AdminForm = ({ admin, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email_address: '',
    password: '',
    phone_number: '',
    url: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (admin) {
      setFormData({
        firstname: admin.firstname || '',
        lastname: admin.lastname || '',
        email_address: admin.email_address || '',
        password: '',
        phone_number: admin.phone_number || '',
        url: admin.url || '',
      });
    }
  }, [admin]);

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
      const submitData = { ...formData };
      if (admin && !submitData.password) {
        delete submitData.password;
      }

      if (admin) {
        await adminAPI.update(admin.id, submitData);
      } else {
        await adminAPI.create(submitData);
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.join(', ') || 'Xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {admin ? 'Adminni tahrirlash' : 'Yangi admin'}
          </h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Ism *</label>
            <input
              type="text"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Familiya *</label>
            <input
              type="text"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email_address"
              value={formData.email_address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Parol {admin ? '(o\'zgartirish uchun)' : '*'}</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required={!admin}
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

          <div className="form-group">
            <label>URL *</label>
            <input
              type="url"
              name="url"
              value={formData.url}
              onChange={handleChange}
              required
            />
          </div>

          <div className="card-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saqlanmoqda...' : admin ? 'Yangilash' : 'Yaratish'}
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

export default AdminForm;

