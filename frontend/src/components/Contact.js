import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create email content
    const emailContent = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0ASubject: ${formData.subject}%0D%0AMessage: ${formData.message}`;
    
    // Open default email client
    window.open(`mailto:Brianmwita117@gmail.com?subject=Artwork Inquiry: ${formData.subject}&body=${emailContent}`);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    
    alert('Thank you! Your email client will open with your message.');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="cyber-contact">
      <div className="container">
        <h2 className="section-title">
          <span className="cyber-glitch" data-text="CONTACT_ME">CONTACT_ME</span>
        </h2>
        
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's Create Something Amazing</h3>
            <p>
              Ready to bring your vision to life? Get in touch with me for custom artwork 
              commissions, collaborations, or any questions about my services. I typically 
              respond within 24 hours.
            </p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-icon">📱</div>
                <div className="contact-details">
                  <h4>WhatsApp & Calls</h4>
                  <p>
                    <a href="https://wa.me/254706362780" className="contact-link" target="_blank" rel="noopener noreferrer">
                      +254 706 362 780
                    </a>
                  </p>
                  <p>Fastest way to reach me for urgent inquiries</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">📧</div>
                <div className="contact-details">
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:Brianmwita117@gmail.com" className="contact-link">
                      Brianmwita117@gmail.com
                    </a>
                  </p>
                  <p>Perfect for detailed project discussions</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">💳</div>
                <div className="contact-details">
                  <h4>M-Pesa Payments</h4>
                  <p>
                    <span className="contact-link">0706362780</span>
                  </p>
                  <p>Brian Mwita - Secure payment processing</p>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="contact-icon">🕒</div>
                <div className="contact-details">
                  <h4>Business Hours</h4>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Emergency projects only</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <h3>Quick Message</h3>
            <form onSubmit={handleSubmit} className="quick-contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="cyber-label">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="cyber-input"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="cyber-label">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="cyber-input"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              
              <div className="form-group-full">
                <label className="cyber-label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="cyber-input"
                  placeholder="What's this about?"
                  required
                />
              </div>
              
              <div className="form-group-full">
                <label className="cyber-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="cyber-textarea"
                  rows="4"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="quick-submit-btn">
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;