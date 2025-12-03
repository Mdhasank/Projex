import express from 'express';
import cors from 'cors';

const app = express();

// Middleware
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));
app.use(cors({origin: process.env.CORS_ORIGIN?.split(',') || 'localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// route
import healthcheckRoutes from './routes/healthchecksRoutes.js';
app.use('/api/v1/healthcheck', healthcheckRoutes);


app.get('/', (req, res) => {
  res.send('Welcome to Projex - Project Management Application');
});

export default app;