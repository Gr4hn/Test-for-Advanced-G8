import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { createServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import dotenv from 'dotenv';

// Routes
import authRoutes from './routes/auth';
import packageRoutes from './routes/packages';
import sensorRoutes from './routes/sensors';
import trackingRoutes from './routes/tracking';

// Services
import { SensorService } from './services/SensorService';

dotenv.config();

const app = express();
const server = createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/chas-advance';

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/sensors', sensorRoutes);
app.use('/api/tracking', trackingRoutes);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Socket.IO för realtidsuppdateringar
io.on('connection', (socket: Socket) => {
  console.log('Klient ansluten:', socket.id);
  
  socket.on('join_package_room', (packageId: string) => {
    socket.join(`package_${packageId}`);
    console.log(`Klient ${socket.id} följer paket ${packageId}`);
  });
  
  socket.on('disconnect', () => {
    console.log('Klient frånkopplad:', socket.id);
  });
});

// Starta sensor service för realtidsdata
const sensorService = new SensorService(io);

const mongooseOptions = {
  ssl: true,
  serverSelectionTimeoutMS: 30000,
  retryWrites: false, // Viktigt för Cosmos DB
  maxPoolSize: 10
};

// Anslut till MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Ansluten till MongoDB');
    server.listen(PORT, () => {
      console.log(`Server körs på port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB anslutningsfel:', error);
    process.exit(1);
  });

export { app, io };