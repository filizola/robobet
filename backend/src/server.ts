import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import betRoutes from './routes/betRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ message: 'RoboBet API is running!' });
});

app.use('/api/bets', betRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});