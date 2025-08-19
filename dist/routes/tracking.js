"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
// GET /api/tracking/:packageId
router.get('/:packageId', (req, res) => {
    // TODO: Implement package tracking logic
    res.json({ message: `Track package ${req.params.packageId} endpoint - not implemented yet` });
});
// POST /api/tracking/:packageId/location
router.post('/:packageId/location', (req, res) => {
    // TODO: Implement update package location logic
    res.json({ message: `Update location for package ${req.params.packageId} endpoint - not implemented yet` });
});
exports.default = router;
