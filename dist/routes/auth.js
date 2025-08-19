"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
// POST /api/auth/login
router.post('/login', (req, res) => {
    // TODO: Implement authentication logic
    res.json({ message: 'Login endpoint - not implemented yet' });
});
// POST /api/auth/register
router.post('/register', (req, res) => {
    // TODO: Implement registration logic
    res.json({ message: 'Register endpoint - not implemented yet' });
});
exports.default = router;
