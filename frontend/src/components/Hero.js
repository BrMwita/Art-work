import React from 'react';

const Hero = () => {
  const scrollToPortfolio = () => {
    document.getElementById('portfolio').scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  const scrollToOrder = () => {
    document.getElementById('portfolio').scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <section className="cyber-hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 className="cyber-title">
              <span className="cyber-glitch" data-text="DIGITAL_ARTISTRY">DIGITAL_ARTISTRY</span>
            </h1>
            <p className="cyber-subtitle">
              Creating <span className="cyber-accent">CYBERPUNK</span> inspired artwork
              with cutting-edge digital techniques. Transforming visions into 
              <span className="cyber-accent"> DIGITAL REALITY</span>.
            </p>
            <div className="hero-buttons">
              <button className="cyber-btn primary" onClick={scrollToPortfolio}>
                EXPLORE PORTFOLIO
              </button>
              <button className="cyber-btn secondary" onClick={scrollToOrder}>
                COMMISSION ART
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="cyber-orb"></div>
            <div className="grid-lines"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;