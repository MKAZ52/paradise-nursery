// src/components/CartItem.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from '../CartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(updateQuantity({ name: item.name, amount: item.quantity + 1 }));
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, amount: item.quantity - 1 }));
    } else {
      dispatch(removeItem({ name: item.name }));
    }
  };

  const handleRemove = () => {
    dispatch(removeItem({ name: item.name }));
  };

  const calculateTotalCost = () => {
    const price = parseFloat(item.cost.substring(1));
    return (price * item.quantity).toFixed(2);
  };

  return (
    <div style={{ 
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button onClick={handleDecrement}>-</button>
          <span>{item.quantity}</span>
          <button onClick={handleIncrement}>+</button>
        </div>
        <p>Subtotal: ${calculateTotalCost()}</p>
        <button onClick={handleRemove} style={{ 
          backgroundColor: '#f44336', 
          color: 'white', 
          border: 'none', 
          padding: '5px 10px', 
          borderRadius: '3px',
          cursor: 'pointer'
        }}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default CartItem;