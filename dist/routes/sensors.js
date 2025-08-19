"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
// GET /api/sensors
router.get('/', (req, res) => {
    // TODO: Implement get all sensors logic
    res.json({ message: 'Get sensors endpoint - not implemented yet' });
});
// POST /api/sensors
router.post('/', (req, res) => {
    // TODO: Implement create sensor reading logic
    res.json({ message: 'Create sensor reading endpoint - not implemented yet' });
});
// GET /api/sensors/:packageId
router.get('/:packageId', (req, res) => {
    // TODO: Implement get sensor readings for package logic
    res.json({ message: `Get sensor readings for package ${req.params.packageId} endpoint - not implemented yet` });
});
exports.default = router;
