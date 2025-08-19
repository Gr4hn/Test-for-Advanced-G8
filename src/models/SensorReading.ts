import mongoose, { Schema, Document } from 'mongoose';
import { SensorReading } from '../types';

const SensorReadingSchema = new Schema<SensorReading & Document>({
  packageId: { type: String, required: true, index: true },
  timestamp: { type: Date, default: Date.now },
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  batteryLevel: { type: Number, required: true },
  alertTriggered: { type: Boolean, default: false },
  alertType: { 
    type: String, 
    enum: ['temperature', 'humidity', 'shock', 'battery_low'],
    required: function() { return this.alertTriggered; }
  }
});

export const SensorReadingModel = mongoose.model<SensorReading & Document>('SensorReading', SensorReadingSchema);