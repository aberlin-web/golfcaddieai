import { Coordinates } from './types';
import { Geolocation } from '@capacitor/geolocation';

export function calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
  const R = 6371e3; // Earth radius in meters
  const φ1 = (coord1.lat * Math.PI) / 180;
  const φ2 = (coord2.lat * Math.PI) / 180;
  const Δφ = ((coord2.lat - coord1.lat) * Math.PI) / 180;
  const Δλ = ((coord2.lng - coord1.lng) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // in meters
}

export async function getCurrentPosition(): Promise<Coordinates> {
  // Check permissions first
  const perm = await Geolocation.checkPermissions();
  if (perm.location === 'denied' || perm.location === 'prompt') {
    await Geolocation.requestPermissions();
  }

  const coordinates = await Geolocation.getCurrentPosition({
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0
  });

  return {
    lat: coordinates.coords.latitude,
    lng: coordinates.coords.longitude,
  };
}
