export interface Driver {
  id: string;
  name: string;
  photo: string;
  rating: number;
  totalRides: number;
  vehicle: string;
  vehicleNumber: string;
  phone: string;
  verified: boolean;
  available: boolean;
  location: { lat: number; lng: number };
}

export interface Ride {
  id: string;
  driverId: string;
  driverName: string;
  driverPhoto: string;
  from: string;
  to: string;
  distance: number;
  price: number;
  duration: number;
  date: string;
  status: 'completed' | 'cancelled' | 'in_progress';
  rating?: number;
}

export interface Zone {
  from: string;
  to: string;
  estimatedPrice: number;
  estimatedDistance: number;
  estimatedDuration: number;
}
