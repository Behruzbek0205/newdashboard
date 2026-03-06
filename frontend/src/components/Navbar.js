import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          Cyberback
        </Link>
        <ul className="navbar-links">
          <li><Link to="/">Bosh Sahifa</Link></li>
          <li><Link to="/products">Mahsulotlar</Link></li>
          <li><Link to="/cards">Kartalar</Link></li>
          <li><Link to="/users">Foydalanuvchilar</Link></li>
          <li><Link to="/addresses">Manzillar</Link></li>
          <li><Link to="/admins">Adminlar</Link></li>
          <li><Link to="/adminpay">Admin To'lov</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

