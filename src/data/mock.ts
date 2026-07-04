import type { Driver, Ride, Zone } from '../types';

export const mockDrivers: Driver[] = [
  { id: 'd1', name: 'Kokou Agbossou', photo: 'https://picsum.photos/seed/drv1/100/100', rating: 4.8, totalRides: 1243, vehicle: 'TVS Apache 150', vehicleNumber: 'BJ 2341 AB', phone: '+229 97 11 11 11', verified: true, available: true, location: { lat: 6.36, lng: 2.42 } },
  { id: 'd2', name: 'Brice Tokoudagba', photo: 'https://picsum.photos/seed/drv2/100/100', rating: 4.6, totalRides: 876, vehicle: 'Yamaha FZ 125', vehicleNumber: 'BJ 5523 CD', phone: '+229 97 22 22 22', verified: true, available: true, location: { lat: 6.37, lng: 2.41 } },
  { id: 'd3', name: 'Firmin Dossou', photo: 'https://picsum.photos/seed/drv3/100/100', rating: 4.9, totalRides: 2105, vehicle: 'Honda CB 150', vehicleNumber: 'BJ 1122 EF', phone: '+229 97 33 33 33', verified: true, available: false, location: { lat: 6.35, lng: 2.43 } },
  { id: 'd4', name: 'Pascal Sènou', photo: 'https://picsum.photos/seed/drv4/100/100', rating: 4.5, totalRides: 534, vehicle: 'Suzuki GD 110', vehicleNumber: 'BJ 7788 GH', phone: '+229 97 44 44 44', verified: true, available: true, location: { lat: 6.38, lng: 2.40 } },
  { id: 'd5', name: 'Christophe Houndété', photo: 'https://picsum.photos/seed/drv5/100/100', rating: 4.7, totalRides: 987, vehicle: 'TVS Star City', vehicleNumber: 'BJ 9900 IJ', phone: '+229 97 55 55 55', verified: false, available: true, location: { lat: 6.36, lng: 2.44 } },
];

export const mockRides: Ride[] = [
  { id: 'r1', driverId: 'd1', driverName: 'Kokou Agbossou', driverPhoto: 'https://picsum.photos/seed/drv1/100/100', from: 'Carrefour Godomey', to: 'Zone des Ambassades', distance: 4.2, price: 500, duration: 12, date: '2026-06-17', status: 'completed', rating: 5 },
  { id: 'r2', driverId: 'd2', driverName: 'Brice Tokoudagba', driverPhoto: 'https://picsum.photos/seed/drv2/100/100', from: 'Akpakpa Carrefour', to: 'Port de Cotonou', distance: 2.8, price: 350, duration: 8, date: '2026-06-16', status: 'completed', rating: 4 },
  { id: 'r3', driverId: 'd3', driverName: 'Firmin Dossou', driverPhoto: 'https://picsum.photos/seed/drv3/100/100', from: 'Dantokpa Marché', to: 'Fidjrossè Beach', distance: 6.5, price: 750, duration: 18, date: '2026-06-15', status: 'completed', rating: 5 },
  { id: 'r4', driverId: 'd1', driverName: 'Kokou Agbossou', driverPhoto: 'https://picsum.photos/seed/drv1/100/100', from: 'Cadjehoun', to: 'Aéroport International', distance: 3.1, price: 400, duration: 9, date: '2026-06-14', status: 'cancelled' },
  { id: 'r5', driverId: 'd4', driverName: 'Pascal Sènou', driverPhoto: 'https://picsum.photos/seed/drv4/100/100', from: 'Pont de Cotonou', to: 'Xwlacodji', distance: 1.5, price: 200, duration: 5, date: '2026-06-13', status: 'completed', rating: 4 },
  { id: 'r6', driverId: 'd5', driverName: 'Christophe Houndété', driverPhoto: 'https://picsum.photos/seed/drv5/100/100', from: 'Mènontin', to: 'Saint-Michel Carrefour', distance: 3.8, price: 450, duration: 11, date: '2026-06-12', status: 'completed', rating: 5 },
  { id: 'r7', driverId: 'd2', driverName: 'Brice Tokoudagba', driverPhoto: 'https://picsum.photos/seed/drv2/100/100', from: 'Cotonou Gare', to: 'Akpakpa PK3', distance: 5.0, price: 600, duration: 15, date: '2026-06-11', status: 'completed', rating: 4 },
];

export const pricingZones: Zone[] = [
  { from: 'Godomey', to: 'Centre Ville', estimatedPrice: 500, estimatedDistance: 4.5, estimatedDuration: 14 },
  { from: 'Akpakpa', to: 'Fidjrossè', estimatedPrice: 700, estimatedDistance: 6.0, estimatedDuration: 18 },
  { from: 'Dantokpa', to: 'Cadjehoun', estimatedPrice: 400, estimatedDistance: 3.5, estimatedDuration: 10 },
  { from: 'Aéroport', to: 'Bénin Marina', estimatedPrice: 600, estimatedDistance: 5.0, estimatedDuration: 15 },
  { from: 'Zongo', to: 'Port', estimatedPrice: 300, estimatedDistance: 2.5, estimatedDuration: 8 },
  { from: 'Cotonou Gare', to: 'PK5', estimatedPrice: 450, estimatedDistance: 3.8, estimatedDuration: 12 },
];

export const cotonouZones = [
  'Godomey', 'Akpakpa', 'Dantokpa', 'Cadjehoun', 'Fidjrossè', 'Aéroport', 'Port', 'Centre Ville', 'Xwlacodji', 'Mènontin', 'Saint-Michel', 'Zongo', 'PK3', 'PK5', 'Pont',
];
