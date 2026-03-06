import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import AdminForm from '../components/AdminForm';
import '../App.css';

const Admins = () => {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAll();
      setAdmins(response.data);
      setError(null);
    } catch (err) {
      setError('Adminlarni yuklashda xatolik yuz berdi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingAdmin(null);
    setShowForm(true);
  };

  const handleEdit = (admin) => {
    setEditingAdmin(admin);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu adminni o\'chirishni xohlaysizmi?')) {
      try {
        await adminAPI.delete(id);
        setSuccess('Admin muvaffaqiyatli o\'chirildi');
        fetchAdmins();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Adminni o\'chirishda xatolik yuz berdi');
        setTimeout(() => setError(null), 3000);
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingAdmin(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingAdmin(null);
    setSuccess('Amal muvaffaqiyatli bajarildi');
    fetchAdmins();
    setTimeout(() => setSuccess(null), 3000);
  };

  if (loading) {
    return <div className="loading">Yuklanmoqda...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Adminlar</h1>
        <button className="btn btn-primary" onClick={handleCreate}>
          + Yangi Admin
        </button>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {showForm && (
        <AdminForm
          admin={editingAdmin}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Ism</th>
              <th>Familiya</th>
              <th>Email</th>
              <th>Telefon</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {admins.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>
                  Adminlar topilmadi
                </td>
              </tr>
            ) : (
              admins.map((admin) => (
                <tr key={admin.id}>
                  <td>{admin.id}</td>
                  <td>{admin.firstname}</td>
                  <td>{admin.lastname}</td>
                  <td>{admin.email_address}</td>
                  <td>{admin.phone_number}</td>
                  <td>
                    <div className="card-actions">
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleEdit(admin)}
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                      >
                        Tahrirlash
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(admin.id)}
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                      >
                        O'chirish
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admins;

