import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../CartSlice';

const ProductList = () => {
  const dispatch = useDispatch();
  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      name: "Snake Plant",
      image: "https://via.placeholder.com/150?text=Snake+Plant",
      description: "Easy care plant that thrives in low light.",
      cost: "$25"
    },
    {
      name: "Pothos",
      image: "https://via.placeholder.com/150?text=Pothos",
      description: "Beautiful trailing vine with heart-shaped leaves.",
      cost: "$20"
    },
    {
      name: "ZZ Plant",
      image: "https://via.placeholder.com/150?text=ZZ+Plant",
      description: "Thrives in all lighting conditions.",
      cost: "$30"
    },
    {
      name: "Monstera",
      image: "https://via.placeholder.com/150?text=Monstera",
      description: "Large glossy leaves with natural holes.",
      cost: "$40"
    },
    {
      name: "Fiddle Leaf Fig",
      image: "https://via.placeholder.com/150?text=Fiddle+Leaf+Fig",
      description: "Striking large leaves on a tall stem.",
      cost: "$50"
    },
    {
      name: "Peace Lily",
      image: "https://via.placeholder.com/150?text=Peace+Lily",
      description: "Beautiful white flowers and air-purifying qualities.",
      cost: "$35"
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart(prev => ({
      ...prev,
      [plant.name]: true
    }));
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Our Houseplants</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '2rem' 
      }}>
        {plantsArray.map((plant, index) => (
          <div key={index} style={{ 
            border: '1px solid #ddd', 
            padding: '1rem', 
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <h3>{plant.name}</h3>
            <p>{plant.description}</p>
            <p style={{ fontWeight: 'bold', color: '#4caf50' }}>{plant.cost}</p>
            <button
              onClick={() => handleAddToCart(plant)}
              disabled={addedToCart[plant.name]}
              style={{
                backgroundColor: addedToCart[plant.name] ? '#ccc' : '#4caf50',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                cursor: addedToCart[plant.name] ? 'not-allowed' : 'pointer'
              }}
            >
              {addedToCart[plant.name] ? "Added to Cart" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;