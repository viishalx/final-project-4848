export enum OpportunityType {
  JOB = 'JOB',
  SERVICE = 'SERVICE',
}

export interface Location {
  lat: number;
  lng: number;
  address?: string;
}

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  type: OpportunityType;
  trustScore: number; // 1-5
  contactPhone: string;
  postedAt: string; // ISO date
  location: Location;
  sourceGroup?: string; // e.g., "City Jobs Group 1"
}

export interface MapViewState {
  center: [number, number];
  zoom: number;
}