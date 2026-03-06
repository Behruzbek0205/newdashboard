import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Home = () => {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Xush kelibsiz!</h1>
      </div>
      <div className="card-grid">
        <div className="card">
          <h2 className="card-title">Mahsulotlar</h2>
          <p>Mahsulotlarni ko'rish va boshqarish</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block', textDecoration: 'none' }}>
            Ko'rish
          </Link>
        </div>
        <div className="card">
          <h2 className="card-title">Kartalar</h2>
          <p>Kartalarni ko'rish va boshqarish</p>
          <Link to="/cards" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block', textDecoration: 'none' }}>
            Ko'rish
          </Link>
        </div>
        <div className="card">
          <h2 className="card-title">Foydalanuvchilar</h2>
          <p>Foydalanuvchilarni ko'rish va boshqarish</p>
          <Link to="/users" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block', textDecoration: 'none' }}>
            Ko'rish
          </Link>
        </div>
        <div className="card">
          <h2 className="card-title">Manzillar</h2>
          <p>Manzillarni ko'rish va boshqarish</p>
          <Link to="/addresses" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block', textDecoration: 'none' }}>
            Ko'rish
          </Link>
        </div>
        <div className="card">
          <h2 className="card-title">Adminlar</h2>
          <p>Adminlarni ko'rish va boshqarish</p>
          <Link to="/admins" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block', textDecoration: 'none' }}>
            Ko'rish
          </Link>
        </div>
        <div className="card">
          <h2 className="card-title">Admin To'lov</h2>
          <p>Admin to'lov kartalarini boshqarish</p>
          <Link to="/adminpay" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block', textDecoration: 'none' }}>
            Ko'rish
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

