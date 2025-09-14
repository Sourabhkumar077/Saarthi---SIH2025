// Defines the structure for an Incident object
export interface Incident {
  id: string;
  title: string;
  category: 'Theft' | 'Harassment' | 'Medical' | 'Accident';
  distance: string; // e.g., "2km away"
  status: 'Active' | 'Resolved';
}

// Defines the structure for a User object
export interface User {
  id: string;
  name: string;
  email: string;
  contact: string;
}
