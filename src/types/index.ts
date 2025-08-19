export interface User {
  id: string;
  email: string;
  password: string;
  role: 'sender' | 'carrier' | 'receiver' | 'admin';
  companyName: string;
  contactInfo: ContactInfo;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactInfo {
  phone: string;
  address: Address;
}

export interface Address {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Package {
  id: string;
  trackingCode: string;
  senderId: string;
  receiverId: string;
  currentCarrierId?: string;
  status: PackageStatus;
  contents: PackageContents;
  sensorData: SensorReading[];
  locationHistory: LocationReading[];
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery: Date;
}

export type PackageStatus = 
  | 'created'
  | 'picked_up'
  | 'in_transit'
  | 'transferred'
  | 'delivered'
  | 'damaged'
  | 'lost';

export interface PackageContents {
  description: string;
  weight: number;
  dimensions: Dimensions;
  temperatureRequirements: TemperatureRange;
  humidityRequirements: HumidityRange;
  fragile: boolean;
}

export interface Dimensions {
  length: number;
  width: number;
  height: number;
}

export interface TemperatureRange {
  min: number;
  max: number;
}

export interface HumidityRange {
  min: number;
  max: number;
}

export interface SensorReading {
  packageId: string;
  timestamp: Date;
  temperature: number;
  humidity: number;
  batteryLevel: number;
  alertTriggered: boolean;
  alertType?: 'temperature' | 'humidity' | 'shock' | 'battery_low';
}

export interface LocationReading {
  packageId: string;
  timestamp: Date;
  latitude: number;
  longitude: number;
  carrierId?: string;
  vehicleId?: string;
  location?: string;
}

export interface Vehicle {
  id: string;
  carrierId: string;
  type: 'truck' | 'train' | 'plane' | 'ship';
  licensePlate?: string;
  capacity: number;
  currentPackages: string[];
  currentLocation?: {
    latitude: number;
    longitude: number;
  };
}