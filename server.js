// import express, { json } from 'express';
// import { config } from 'dotenv';
// import connectDB from './config/db';

// config();
// connectDB();

// const app = express();
// app.use(json());

// app.use('/api/auth', require('./routes/auth.routes'));
// app.use('/api/users', require('./routes/user.routes'));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

import express from 'express';
import { config } from 'dotenv';
import connectDB from './config/db.js';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import xss from 'xss-clean';
import mongoSanitize from 'express-mongo-sanitize';

// Import routes
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';

config();
connectDB();

const app = express();

// Parse JSON
app.use(express.json({ limit: '10kb' }));
// ----------------- SECURITY -----------------

// Set secure HTTP headers
app.use(helmet());

// Enable CORS
app.use(cors({
  origin: process.env.CLIENT_URL || '*', // restrict to frontend in prod
  methods: ['GET','POST','PUT','PATCH','DELETE'],
  credentials: true
}));

// Rate limiting (10 requests per minute per IP)
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10,
  message: {
    message: 'Too many requests from this IP, please try again later'
  }
});
app.use(limiter);

// Prevent XSS attacks
app.use(xss());

// Prevent MongoDB Operator Injection
app.use(mongoSanitize());

// --------------- ROUTES -----------------
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// --------------- ERROR HANDLING ---------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// --------------- START SERVER -----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
