import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact'; // Add this import
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';

function App() {
  const [artworks, setArtworks] = useState([]);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    fetch('/api/artworks')
      .then(res => res.json())
      .then(data => setArtworks(data))
      .catch(err => console.error('Error fetching artworks:', err));
  }, []);

  const handleOrderClick = (artwork) => {
    setSelectedArtwork(artwork);
    setShowOrderForm(true);
  };

  return (
    <div className="App">
      <Header />
      <Hero />
      <Skills />
      <Portfolio 
        artworks={artworks} 
        onOrderClick={handleOrderClick}
      />
      <Contact /> {/* Add this line */}
      {showOrderForm && (
        <OrderForm 
          artwork={selectedArtwork}
          onClose={() => setShowOrderForm(false)}
        />
      )}
      <Footer />
    </div>
  );
}

export default App;