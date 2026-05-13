import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { products } from './products.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API route to get products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// API route to handle contact form submission
app.post('/api/contact', (req, res) => {
  const { name, phone, city, pickle, quantity, message } = req.body;
  console.log('Received order/contact request:', { name, phone, city, pickle, quantity, message });
  
  // Here we would typically save to MongoDB
  // For now we mock success
  res.status(200).json({ success: true, message: 'Message received successfully!' });
});

app.listen(PORT, () => {
  console.log(`Avakaya Amma Backend running on port ${PORT}`);
});
