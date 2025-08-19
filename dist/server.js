"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.io = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const mongoose_1 = __importDefault(require("mongoose"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const dotenv_1 = __importDefault(require("dotenv"));
// Routes
const auth_1 = __importDefault(require("./routes/auth"));
const packages_1 = __importDefault(require("./routes/packages"));
const sensors_1 = __importDefault(require("./routes/sensors"));
const tracking_1 = __importDefault(require("./routes/tracking"));
// Services
const SensorService_1 = require("./services/SensorService");
dotenv_1.default.config();
const app = (0, express_1.default)();
exports.app = app;
const server = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});
exports.io = io;
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/chas-advance';
// Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.use('/api/auth', auth_1.default);
app.use('/api/packages', packages_1.default);
app.use('/api/sensors', sensors_1.default);
app.use('/api/tracking', tracking_1.default);
// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});
// Socket.IO för realtidsuppdateringar
io.on('connection', (socket) => {
    console.log('Klient ansluten:', socket.id);
    socket.on('join_package_room', (packageId) => {
        socket.join(`package_${packageId}`);
        console.log(`Klient ${socket.id} följer paket ${packageId}`);
    });
    socket.on('disconnect', () => {
        console.log('Klient frånkopplad:', socket.id);
    });
});
// Starta sensor service för realtidsdata
const sensorService = new SensorService_1.SensorService(io);
// Anslut till MongoDB
mongoose_1.default.connect(MONGODB_URI)
    .then(() => {
    console.log('Ansluten till MongoDB');
    server.listen(PORT, () => {
        console.log(`Server körs på port ${PORT}`);
    });
})
    .catch((error) => {
    console.error('MongoDB anslutningsfel:', error);
    process.exit(1);
});
