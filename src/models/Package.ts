import mongoose, { Schema, Document } from 'mongoose';
import { Package as IPackage } from '../types';

const PackageSchema = new Schema<IPackage & Document>({
  trackingCode: { type: String, required: true, unique: true },
  senderId: { type: String, required: true },
  receiverId: { type: String, required: true },
  currentCarrierId: { type: String },
  status: { 
    type: String, 
    enum: ['created', 'picked_up', 'in_transit', 'transferred', 'delivered', 'damaged', 'lost'],
    default: 'created'
  },
  contents: {
    description: { type: String, required: true },
    weight: { type: Number, required: true },
    dimensions: {
      length: { type: Number, required: true },
      width: { type: Number, required: true },
      height: { type: Number, required: true }
    },
    temperatureRequirements: {
      min: { type: Number, required: true },
      max: { type: Number, required: true }
    },
    humidityRequirements: {
      min: { type: Number, required: true },
      max: { type: Number, required: true }
    },
    fragile: { type: Boolean, default: false }
  },
  estimatedDelivery: { type: Date, required: true }
}, {
  timestamps: true
});

export const PackageModel = mongoose.model<IPackage & Document>('Package', PackageSchema);