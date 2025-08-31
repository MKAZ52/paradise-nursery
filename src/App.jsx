import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <div className="App">
        {/* Navigation */}
        <nav style={{ 
          backgroundColor: '#2e7d32', 
          padding: '1rem',
          marginBottom: '2rem'
        }}>
          <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>
            Paradise Nursery
          </Link>
          <Link to="/plants" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>
            Plants
          </Link>
          <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>
            Cart ({totalItems})
          </Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <h1>Welcome to Paradise Nursery</h1>
              <p>Your one-stop shop for beautiful houseplants</p>
              <Link to="/plants">
                <button style={{ 
                  backgroundColor: '#4caf50', 
                  color: 'white', 
                  padding: '10px 20px', 
                  border: 'none', 
                  borderRadius: '5px',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}>
                  Get Started
                </button>
              </Link>
            </div>
          } />
          <Route path="/plants" element={<ProductList />} />
          <Route path="/cart" element={
            <div style={{ padding: '2rem' }}>
              <h2>Your Shopping Cart</h2>
              {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
              ) : (
                <div>
                  {cartItems.map((item, index) => (
                    <div key={index} style={{ 
                      border: '1px solid #ddd', 
                      padding: '1rem', 
                      marginBottom: '1rem',
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      <img src={item.image} alt={item.name} style={{ width: '100px', marginRight: '1rem' }} />
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.cost}</p>
                        <p>Quantity: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <Link to="/plants">
                <button style={{ 
                  backgroundColor: '#2196f3', 
                  color: 'white', 
                  padding: '10px 20px', 
                  border: 'none', 
                  borderRadius: '5px',
                  marginTop: '1rem'
                }}>
                  Continue Shopping
                </button>
              </Link>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;