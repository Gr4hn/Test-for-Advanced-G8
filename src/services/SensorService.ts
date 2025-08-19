import { Server as SocketIOServer } from 'socket.io';
import { SensorReading } from '../types';

export class SensorService {
  private io: SocketIOServer;
  private sensorSimulationInterval: NodeJS.Timeout | null = null;

  constructor(socketServer: SocketIOServer) {
    this.io = socketServer;
    this.startSensorSimulation();
  }

  private startSensorSimulation(): void {
    // Simulate sensor readings every 5 seconds
    this.sensorSimulationInterval = setInterval(async () => {
      await this.generateMockSensorData();
    }, 5000);

    console.log('Sensor simulation started');
  }

  private async generateMockSensorData(): Promise<void> {
    try {
      // Generate mock sensor data for different packages
      const mockPackageIds = ['package_1', 'package_2', 'package_3'];
      
      for (const packageId of mockPackageIds) {
        const temperature = this.generateTemperature();
        const humidity = this.generateHumidity();
        const location = this.generateLocation();

        const sensorReading = {
          packageId,
          temperature,
          humidity,
          location,
          timestamp: new Date(),
          batteryLevel: Math.random() * 100
        };

        // Emit sensor data to clients following this package
        this.io.to(`package_${packageId}`).emit('sensor_update', sensorReading);

        console.log(`Sensor data emitted for ${packageId}:`, sensorReading);
      }
    } catch (error) {
      console.error('Error generating sensor data:', error);
    }
  }

  private generateTemperature(): number {
    // Generate temperature between -10 and 30 degrees Celsius
    return Math.round((Math.random() * 40 - 10) * 10) / 10;
  }

  private generateHumidity(): number {
    // Generate humidity between 20% and 80%
    return Math.round((Math.random() * 60 + 20) * 10) / 10;
  }

  private generateLocation(): { latitude: number; longitude: number } {
    // Generate random location (Stockholm area as example)
    const baseLat = 59.3293;
    const baseLng = 18.0686;
    
    return {
      latitude: baseLat + (Math.random() - 0.5) * 0.1,
      longitude: baseLng + (Math.random() - 0.5) * 0.1
    };
  }

  public stopSensorSimulation(): void {
    if (this.sensorSimulationInterval) {
      clearInterval(this.sensorSimulationInterval);
      this.sensorSimulationInterval = null;
      console.log('Sensor simulation stopped');
    }
  }

  public emitAlarm(packageId: string, message: string): void {
    this.io.to(`package_${packageId}`).emit('alarm', {
      packageId,
      message,
      timestamp: new Date()
    });
  }
}