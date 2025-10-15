const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, '../frontend/public/images')));

// Serve React app in production
app.use(express.static(path.join(__dirname, '../frontend/build')));

// Sample artworks data with actual image paths
const artworks = [
  {
    id: 'ART-001',
    title: 'Cyber Cityscape',
    description: 'Futuristic metropolis with towering skyscrapers, neon lights, and flying vehicles in a dystopian cyberpunk setting',
    price: 15000,
    image: '/images/artworks/cyber-cityscape.jpg',
    tags: ['Digital Art', 'Cityscape', 'Cyberpunk', 'Futuristic'],
    dimensions: '4000x3000px',
    format: 'Digital PNG',
    delivery: '3-5 days'
  },
  {
    id: 'ART-002',
    title: 'Neon Samurai',
    description: 'Cyber-enhanced samurai warrior with glowing neon armor and traditional Japanese elements fused with technology',
    price: 12000,
    image: '/images/artworks/neon-samurai.jpg',
    tags: ['Character', 'Samurai', 'Cyberpunk', 'Portrait'],
    dimensions: '3500x4500px',
    format: 'Digital PNG',
    delivery: '2-4 days'
  },
  {
    id: 'ART-003',
    title: 'Hologram Interface',
    description: 'Advanced user interface design with holographic displays, data visualizations, and interactive elements',
    price: 10000,
    image: '/images/artworks/hologram-interface.jpg',
    tags: ['UI Design', 'Hologram', 'Interface', 'Futuristic'],
    dimensions: '5000x3000px',
    format: 'Digital PNG',
    delivery: '4-6 days'
  },
  {
    id: 'ART-004',
    title: 'Data Stream',
    description: 'Abstract visualization of data flowing through neural networks with glowing particles and connection nodes',
    price: 8000,
    image: '/images/artworks/data-stream.jpg',
    tags: ['Abstract', 'Data', 'Network', 'Glowing'],
    dimensions: '4000x4000px',
    format: 'Digital PNG',
    delivery: '2-3 days'
  },
  {
    id: 'ART-005',
    title: 'Android Portrait',
    description: 'Highly detailed robotic character portrait showing emotional expression through advanced synthetic features',
    price: 18000,
    image: '/images/artworks/android-portrait.jpg',
    tags: ['Portrait', 'Android', 'Character', 'Robotic'],
    dimensions: '4500x5500px',
    format: 'Digital PNG',
    delivery: '5-7 days'
  },
  {
    id: 'ART-006',
    title: 'Virtual Reality',
    description: 'Immersive VR environment with cyber elements, floating interfaces, and digital landscapes',
    price: 16000,
    image: '/images/artworks/virtual-reality.jpg',
    tags: ['VR', 'Environment', 'Immersive', 'Digital World'],
    dimensions: '6000x4000px',
    format: 'Digital PNG',
    delivery: '6-8 days'
  }
];

// Store orders in memory
let orders = [];

// Routes
app.get('/api/artworks', (req, res) => {
  res.json(artworks);
});

app.get('/api/artworks/:id', (req, res) => {
  const artwork = artworks.find(a => a.id === req.params.id);
  if (!artwork) {
    return res.status(404).json({ error: 'Artwork not found' });
  }
  res.json(artwork);
});

app.post('/api/orders', (req, res) => {
  const order = {
    id: 'ORD-' + Date.now(),
    ...req.body,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  
  orders.push(order);
  
  console.log('🚀 NEW ORDER RECEIVED:');
  console.log('📦 Order ID:', order.id);
  console.log('👤 Client:', order.name);
  console.log('📧 Email:', order.email);
  console.log('📱 Phone:', order.phone);
  console.log('💰 Budget: KSh', order.budget);
  console.log('🎨 Artwork:', order.artworkId);
  console.log('⏰ Deadline:', order.deadline);
  
  // M-Pesa integration placeholder
  console.log('💳 M-Pesa Payment required to: 0706362780 (Brian Mwita)');
  
  res.status(201).json({ 
    success: true, 
    orderId: order.id,
    message: 'Order received successfully! We will contact you via WhatsApp for payment instructions.',
    contact: {
      whatsapp: '0706362780',
      email: 'Brianmwita117@gmail.com',
      mpesa: '0706362780'
    }
  });
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Image upload endpoint (for future use)
app.post('/api/upload', (req, res) => {
  // This would handle file uploads when you add artwork management
  res.json({ message: 'Upload endpoint ready - implement file handling' });
});

// Serve React app for any other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log('🚀 Cyber Artwork Server Started!');
  console.log(`📍 Port: ${PORT}`);
  console.log('💳 M-Pesa: 0706362780 (Brian Mwita)');
  console.log('📧 Email: Brianmwita117@gmail.com');
  console.log('📱 WhatsApp: 0706362780');
  console.log(`🖼️ ${artworks.length} artworks loaded`);
});