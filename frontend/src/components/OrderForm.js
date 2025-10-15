import React, { useState } from 'react';

const OrderForm = ({ artwork, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
    budget: artwork ? artwork.price : '',
    deadline: '',
    artworkId: artwork?.id || '',
    artworkTitle: artwork?.title || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        // Create WhatsApp message
        const whatsappMessage = `Hello Brian! I would like to order artwork:\n\n` +
          `Artwork: ${formData.artworkTitle}\n` +
          `Budget: KSh ${formData.budget}\n` +
          `Description: ${formData.description}\n` +
          `Deadline: ${formData.deadline}\n\n` +
          `My details:\n` +
          `Name: ${formData.name}\n` +
          `Email: ${formData.email}\n` +
          `Phone: ${formData.phone}`;

        const whatsappUrl = `https://wa.me/254706362780?text=${encodeURIComponent(whatsappMessage)}`;
        
        alert(`Order submitted successfully! Order ID: ${result.orderId}\n\nWe will contact you via WhatsApp for payment instructions.`);
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        onClose();
      } else {
        alert('Error submitting order. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('Network error. Please check your connection and try again.');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="cyber-modal">
      <div className="modal-content">
        <div className="modal-header">
          <h3>COMMISSION ARTWORK</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        {artwork && (
          <div className="selected-artwork">
            <div className="artwork-preview">
              <img src={artwork.image} alt={artwork.title} />
              <div className="artwork-info">
                <h4>{artwork.title}</h4>
                <p className="price">KSh {artwork.price.toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="cyber-form">
          <div className="form-grid">
            <div className="form-group">
              <label className="cyber-label">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="cyber-input"
                required
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="form-group">
              <label className="cyber-label">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="cyber-input"
                required
                placeholder="your@email.com"
              />
            </div>
            
            <div className="form-group">
              <label className="cyber-label">Phone (M-Pesa) *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="cyber-input"
                required
                placeholder="07XXXXXXXX"
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit phone number"
              />
            </div>
            
            <div className="form-group">
              <label className="cyber-label">Budget (KSh) *</label>
              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="cyber-input"
                required
                min="1000"
                step="500"
                placeholder="15000"
              />
            </div>
            
            <div className="form-group">
              <label className="cyber-label">Deadline *</label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className="cyber-input"
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group full-width">
              <label className="cyber-label">Artwork Description & Requirements *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="cyber-textarea"
                rows="5"
                required
                placeholder="Describe what you want in your artwork... (style, colors, elements, mood, etc.)"
              ></textarea>
            </div>
          </div>

          <div className="payment-info">
            <h4>💳 Payment Information</h4>
            <p>M-Pesa: <strong>0706362780 (Brian Mwita)</strong></p>
            <p>We will contact you via WhatsApp for payment confirmation.</p>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="cyber-btn primary">
              📱 SUBMIT ORDER VIA WHATSAPP
            </button>
            <button type="button" className="cyber-btn secondary" onClick={onClose}>
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;