// 1. LOAD .env FIRST
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Import Design Model
const Design = require('./models/Design');

const app = express();
const PORT = process.env.PORT || 5000;

// 2. MODERN MongoDB Connection (NO DEPRECATED OPTIONS)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/customdesigner')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => {
    console.error('❌ MongoDB Error:', err.message);
    console.log('⚠️ App continues without database');
  });

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

console.log('🌍 Backend using PORT:', PORT);
console.log('🔗 Frontend URL:', process.env.FRONTEND_URL || 'http://localhost:5173');

// Health check
app.get('/', (req, res) => {
  res.json({ 
    status: '🚀 Custom Designer Backend LIVE!',
    port: PORT,
    mongodb: mongoose.connection.readyState === 1,
    timestamp: new Date().toISOString()
  });
});

// ✅ SAVE DESIGN TO MONGODB
app.post('/api/design/save', async (req, res) => {
  try {
    const designData = req.body;
    console.log('🎨 SAVING TO MONGODB:', designData.fabric, '₹', designData.price);
    
    const design = new Design(designData);
    const savedDesign = await design.save();
    
    console.log('💾 Design SAVED to MongoDB:', savedDesign._id);
    res.json({
      success: true,
      message: '✅ Design saved to database!',
      design: savedDesign
    });
  } catch (error) {
    console.error('❌ MongoDB Save Error:', error.message);
    res.status(500).json({ 
      success: false, 
      error: 'Save failed' 
    });
  }
});

// ✅ GET ALL SAVED DESIGNS
app.get('/api/designs', async (req, res) => {
  try {
    const designs = await Design.find().sort({ createdAt: -1 }).limit(20);
    console.log(`📋 Fetched ${designs.length} designs from MongoDB`);
    res.json({
      success: true,
      count: designs.length,
      designs: designs
    });
  } catch (error) {
    console.error('❌ Fetch designs error:', error.message);
    res.status(500).json({ error: 'Failed to fetch designs' });
  }
});

// ✅ DELETE DESIGN
app.delete('/api/design/:id', async (req, res) => {
  try {
    const deleted = await Design.findByIdAndDelete(req.params.id);
    if (deleted) {
      console.log('🗑️ Design deleted:', req.params.id);
      res.json({ success: true, message: 'Design deleted' });
    } else {
      res.status(404).json({ error: 'Design not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Delete failed' });
  }
});

// ✅ EXPRESS v5 SAFE 404
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found', 
    available: ['/', '/api/designs', '/api/design/save'] 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Backend LIVE: http://localhost:${PORT}`);
  console.log(`📱 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
  console.log(`🗄️ MongoDB: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
  console.log('✅ Fullstack 3D Designer Ready!\n');
});
