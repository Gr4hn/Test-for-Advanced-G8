import mongoose, { Schema, Document } from 'mongoose';

interface UserDocument extends Document {
  email: string;
  password: string;
  role: 'sender' | 'carrier' | 'receiver' | 'admin';
  companyName: string;
  contactInfo?: {
    phone?: string;
    address?: {
      street?: string;
      city?: string;
      postalCode?: string;
      country?: string;
    };
  };
  createdAt: Date;
  updatedAt: Date;
}

const ContactInfoSchema = new Schema({
  phone: { type: String },
  address: {
    street: { type: String },
    city: { type: String },
    postalCode: { type: String },
    country: { type: String }
  }
}, { _id: false }); // Disable _id for subdocuments

const UserSchema = new Schema<UserDocument>({
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: true,
    minlength: 6
  },
  role: { 
    type: String, 
    enum: ['sender', 'carrier', 'receiver', 'admin'],
    required: true 
  },
  companyName: { 
    type: String, 
    required: true,
    trim: true
  },
  contactInfo: {
    type: ContactInfoSchema,
    required: false
  }
}, {
  timestamps: true // Automatically creates createdAt and updatedAt
});

// Index for faster email lookups
UserSchema.index({ email: 1 });

export default mongoose.model<UserDocument>('User', UserSchema);