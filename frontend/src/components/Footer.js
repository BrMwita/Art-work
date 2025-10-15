import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="cyber-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="cyber-text">BR1AN</span>
              <span className="cyber-glow">MW1T4</span>
            </div>
            <p className="footer-tagline">
              Creating cutting-edge digital artwork with cyberpunk inspiration. 
              Transforming ideas into stunning visual experiences through advanced 
              digital techniques and creative innovation.
            </p>
            <div className="social-links">
              <a href="https://wa.me/254706362780" className="social-link" target="_blank" rel="noopener noreferrer">
                💬
              </a>
              <a href="mailto:Brianmwita117@gmail.com" className="social-link">
                📧
              </a>
              <a href="tel:+254706362780" className="social-link">
                📞
              </a>
            </div>
          </div>
          
          <div className="footer-column">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#portfolio">Digital Artwork</a></li>
              <li><a href="#portfolio">Custom Commissions</a></li>
              <li><a href="#portfolio">UI/UX Design</a></li>
              <li><a href="#portfolio">3D Modeling</a></li>
              <li><a href="#portfolio">Concept Art</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#order">Order Process</a></li>
              <li><a href="#portfolio">Pricing</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Business Info</h4>
            <div className="business-hours">
              <p>
                <span className="hours-day">Mon - Fri:</span>
                <span className="hours-time">9:00 AM - 6:00 PM</span>
              </p>
              <p>
                <span className="hours-day">Saturday:</span>
                <span className="hours-time">10:00 AM - 4:00 PM</span>
              </p>
              <p>
                <span className="hours-day">Sunday:</span>
                <span className="hours-time">Emergency Only</span>
              </p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Brian Mwita. All systems operational. All rights reserved.</p>
          <div className="payment-methods">
            <span className="payment-method">M-Pesa</span>
            <span className="payment-method">Bank Transfer</span>
            <span className="payment-method">Secure Payment</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;