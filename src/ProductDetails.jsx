import React, { useState } from 'react';
import './ProductDetails.css';

const ProductDetails = ({ onCalculate, onReset }) => {
  const [form, setForm] = useState({ name: '', qty: "", price: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ 
      ...prev, 
      [name]: name === 'name' ? value : value === "" ? "" : Number(value) 
    }));
  };

  const handleReset = () => {
    setForm({ name: '', qty: "", price: "" });
    onReset();
  };

  return (
    <div className="product-card">
      <h3><span>🛒</span> Item Entry</h3>
      
      <div className="input-group">
        <label>Product Name</label>
        <input 
          placeholder="e.g. Wireless Mouse"
          name="name" 
          value={form.name} 
          onChange={handleChange} 
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="input-group">
          <label>Quantity</label>
          <input 
            type="number" 
            name="qty" 
            placeholder="0"
            value={form.qty} 
            onChange={handleChange} 
          />
        </div>

        <div className="input-group">
          <label>Price</label>
          <input 
            type="number" 
            name="price" 
            placeholder="0.00"
            value={form.price} 
            onChange={handleChange} 
          />
        </div>
      </div>

      <div className="button-container">
        <button 
          className="btn-primary"
          onClick={() => onCalculate(form)} 
          disabled={!form.name || !form.qty || !form.price}
        >
          Calculate
        </button>
        <button className="btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
