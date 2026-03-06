import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Cards from './pages/Cards';
import Users from './pages/Users';
import Addresses from './pages/Addresses';
import Admins from './pages/Admins';
import AdminPay from './pages/AdminPay';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cards" element={<Cards />} />
            <Route path="/users" element={<Users />} />
            <Route path="/addresses" element={<Addresses />} />
            <Route path="/admins" element={<Admins />} />
            <Route path="/adminpay" element={<AdminPay />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

