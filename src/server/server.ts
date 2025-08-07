import express from 'express';
import cors from 'cors';
import { Pool } from 'pg';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import * as tf from '@tensorflow/tfjs';
import path from 'path';

dotenv.config();

// Initialize Express app
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../../dist')));

// PostgreSQL connection
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'callcenter',
  password: process.env.DB_PASSWORD || 'postgres',
  port: parseInt(process.env.DB_PORT || '5432')
});

// Basic health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Server is running' });
});

// Database connection test
app.get('/api/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.status(200).json({ status: 'ok', time: result.rows[0].now });
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).json({ status: 'error', message: 'Database connection failed' });
  }
});

// API Routes
app.get('/api/agents', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM agents ORDER BY full_name');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching agents:', error);
    res.status(500).json({ error: 'Failed to fetch agents' });
  }
});

app.get('/api/calls', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM calls ORDER BY start_time DESC');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching calls:', error);
    res.status(500).json({ error: 'Failed to fetch calls' });
  }
});

app.get('/api/queues', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM queues ORDER BY name');
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching queues:', error);
    res.status(500).json({ error: 'Failed to fetch queues' });
  }
});

// AI routes
app.post('/api/ai/sentiment', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }
    
    // Mock sentiment analysis (would be replaced with actual TensorFlow.js model)
    // This is a placeholder for actual sentiment analysis
    const sentimentScore = Math.random() * 2 - 1; // Random score between -1 and 1
    
    res.status(200).json({ score: sentimentScore });
  } catch (error) {
    console.error('Error analyzing sentiment:', error);
    res.status(500).json({ error: 'Failed to analyze sentiment' });
  }
});

app.post('/api/ai/predict-volume', async (req, res) => {
  try {
    const { date } = req.body;
    if (!date) {
      return res.status(400).json({ error: 'Date is required' });
    }
    
    // Mock call volume prediction (would be replaced with actual ML model)
    const predictedVolume = Math.floor(Math.random() * 100) + 150;
    const confidenceInterval = [
      predictedVolume - Math.floor(Math.random() * 20),
      predictedVolume + Math.floor(Math.random() * 20)
    ];
    
    res.status(200).json({
      date,
      predictedVolume,
      confidenceInterval,
      confidence: 0.92
    });
  } catch (error) {
    console.error('Error predicting call volume:', error);
    res.status(500).json({ error: 'Failed to predict call volume' });
  }
});

// Asterisk API Integration
// This is a mock implementation that would be replaced with actual Asterisk ARI/AMI integration
app.post('/api/asterisk/call', (req, res) => {
  const { number, agentId } = req.body;
  
  if (!number || !agentId) {
    return res.status(400).json({ error: 'Phone number and agent ID are required' });
  }
  
  // In a real implementation, this would initiate a call via Asterisk
  setTimeout(() => {
    // Simulate a call being connected
    io.emit('call:initiated', {
      id: `call-${Date.now()}`,
      agentId,
      number,
      status: 'connecting'
    });
  }, 1000);
  
  res.status(202).json({ status: 'initiated', message: 'Call is being initiated' });
});

// Socket.IO for real-time communication
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // When agent changes status
  socket.on('agent:status', (data) => {
    // In a real app, this would update the database
    console.log(`Agent ${data.agentId} changed status to ${data.status}`);
    
    // Broadcast to all connected clients
    io.emit('agent:status_updated', data);
  });
  
  // When a new call comes in
  socket.on('call:new', (data) => {
    // In a real app, this would be triggered by Asterisk
    console.log(`New call from ${data.caller}`);
    
    // Broadcast to all connected clients
    io.emit('call:incoming', data);
  });
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Serve the frontend for any other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../dist/index.html'));
});

// Start the server
const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});