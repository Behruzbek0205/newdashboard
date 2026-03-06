import React, { useState, useEffect } from 'react';
import { adminPayAPI } from '../services/api';
import AdminPayForm from '../components/AdminPayForm';
import '../App.css';

const AdminPay = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingCard, setEditingCard] = useState(null);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      setLoading(true);
      const response = await adminPayAPI.getAll();
      setCards(response.data);
      setError(null);
    } catch (err) {
      setError('Kartalarni yuklashda xatolik yuz berdi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingCard(null);
    setShowForm(true);
  };

  const handleEdit = (card) => {
    setEditingCard(card);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu kartani o\'chirishni xohlaysizmi?')) {
      try {
        await adminPayAPI.delete(id);
        setSuccess('Karta muvaffaqiyatli o\'chirildi');
        fetchCards();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Kartani o\'chirishda xatolik yuz berdi');
        setTimeout(() => setError(null), 3000);
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingCard(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingCard(null);
    setSuccess('Amal muvaffaqiyatli bajarildi');
    fetchCards();
    setTimeout(() => setSuccess(null), 3000);
  };

  const maskCardNumber = (cardNumber) => {
    if (!cardNumber) return '';
    const last4 = cardNumber.slice(-4);
    return `**** **** **** ${last4}`;
  };

  if (loading) {
    return <div className="loading">Yuklanmoqda...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Admin To'lov Kartalari</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          + Yangi Karta
        </button>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {showForm && (
        <AdminPayForm
          card={editingCard}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      <div className="card-grid">
        {cards.length === 0 ? (
          <p>Kartalar topilmadi</p>
        ) : (
          cards.map((card) => (
            <div key={card.id} className="card">
              <h3 className="card-title">Karta #{card.id}</h3>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Karta raqami:</strong> {maskCardNumber(card.card_number)}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Oy/Yil:</strong> {card.month}
              </p>
              <p style={{ marginBottom: '1rem' }}>
                <strong>CVV:</strong> ***
              </p>
              <div className="card-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => handleEdit(card)}
                >
                  Tahrirlash
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(card.id)}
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

export default AdminPay;

