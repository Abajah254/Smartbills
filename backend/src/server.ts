import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import patientRoutes from './routes/patientRoutes';
import visitRoutes from './routes/visitRoutes';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  console.error('MONGO_URI is not set in .env');
  process.exit(1);
}

const startServer = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');

    // Middleware
    app.use(helmet());
    app.use(cors());
    app.use(morgan('dev'));
    app.use(express.json());

    // Routes
    app.use('/api/patients', patientRoutes);
    app.use('/api/visits', visitRoutes);

    app.get('/', (req, res) => {
      res.json({ message: 'Smart Bills System API' });
    });

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

startServer();
