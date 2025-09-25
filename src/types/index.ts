// Defines the structure for an Incident object
export interface Incident {
  incident_id: string;
  title: string;
  description: string;
  category: 'Theft' | 'Harassment' | 'Medical' | 'Accident';
  latitude?: string;
  longitude?: string;
  status: 'Active' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  created_at: string;
  distance?: string; // e.g., "2km away" - calculated field
}

// Defines the structure for an Alert object
export interface Alert {
  alert_id: string;
  incident_id: string;
  title: string;
  category: 'Theft' | 'Harassment' | 'Medical' | 'Accident';
  distance?: string;
  status: 'Active' | 'Resolved';
  created_at: string;
}

// Defines the structure for a User object
export interface User {
  user_id: string;
  full_name: string;
  email: string;
  user_type: 'tourist' | 'authority';
  blockchain_id?: string; // Optional field from backend
  department?: string;   // Optional field from backend
}

// Defines the structure for Tourist Profile
export interface TouristProfile {
  tourist_id: string;
  full_name: string;
  document_type: string;
  document_number: string;
  nationality: string;
  trip_start: string;
  trip_end: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  blockchain_id: string;
  safety_score: number;
}

// Defines the structure for Authority Profile
export interface AuthorityProfile {
  authority_id: string;
  full_name: string;
  department: string;
  designation?: string;
  contact_number?: string;
}
