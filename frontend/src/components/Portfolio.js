import React from 'react';

const Portfolio = ({ artworks, onOrderClick }) => {
  
  // Fallback image in case the image doesn't load
  const handleImageError = (e) => {
    e.target.src = '/images/placeholder-artwork.jpg';
    e.target.alt = 'Artwork image not available';
  };

  // Fallback for missing images
  const getImageSrc = (artwork) => {
    return artwork.image || '/images/placeholder-artwork.jpg';
  };

  return (
    <section id="portfolio" className="cyber-portfolio">
      <div className="container">
        <h2 className="section-title">
          <span className="cyber-glitch" data-text="PORTFOLIO_DB">PORTFOLIO_DB</span>
        </h2>
        
        <div className="portfolio-grid">
          {artworks.map((artwork, index) => (
            <div key={artwork.id} className="portfolio-item fade-in">
              <div className="cyber-card">
                <div className="card-header">
                  <span className="card-id">{artwork.id}</span>
                  <span className="card-price">KSh {artwork.price.toLocaleString()}</span>
                </div>
                
                <div className="card-image">
                  <img 
                    src={getImageSrc(artwork)} 
                    alt={artwork.title}
                    onError={handleImageError}
                    loading="lazy"
                  />
                  <div className="card-overlay">
                    <button 
                      className="cyber-btn small"
                      onClick={() => onOrderClick(artwork)}
                    >
                      <span className="btn-icon">⚡</span>
                      ORDER NOW
                    </button>
                  </div>
                </div>
                
                <div className="card-content">
                  <h3 className="card-title">{artwork.title}</h3>
                  <p className="card-desc">{artwork.description}</p>
                  
                  <div className="artwork-details">
                    <div className="detail-item">
                      <span className="detail-label">Dimensions:</span>
                      <span className="detail-value">{artwork.dimensions}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Format:</span>
                      <span className="detail-value">{artwork.format}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Delivery:</span>
                      <span className="detail-value">{artwork.delivery}</span>
                    </div>
                  </div>
                  
                  <div className="card-tags">
                    {artwork.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="cyber-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upload instructions for Brian */}
        <div className="upload-instructions fade-in">
          <div className="cyber-card">
            <div className="card-content">
              <h3 className="card-title">📁 Add Your Artwork Images</h3>
              <p className="card-desc">
                To add your actual artwork images:
              </p>
              <ol className="instructions-list">
                <li>Save your images in <code>frontend/public/images/artworks/</code></li>
                <li>Name them: <code>cyber-cityscape.jpg</code>, <code>neon-samurai.jpg</code>, etc.</li>
                <li>Recommended size: 800x600px or larger</li>
                <li>Formats: JPG, PNG, or WebP</li>
              </ol>
              <div className="cyber-tag">Development Note</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;