import { Incident, User } from '../types';

// Dummy data for the alerts list
export const dummyIncidents: Incident[] = [
  {
    id: '1',
    title: 'Theft reported near City Centre',
    category: 'Theft',
    distance: '1.5km away',
    status: 'Active',
  },
  {
    id: '2',
    title: 'Minor accident on Main Street',
    category: 'Accident',
    distance: '3km away',
    status: 'Active',
  },
  {
    id: '3',
    title: 'Suspicious activity reported',
    category: 'Harassment',
    distance: '500m away',
    status: 'Resolved',
  },
  {
    id: '4',
    title: 'Medical assistance required at Park',
    category: 'Medical',
    distance: '2.2km away',
    status: 'Active',
  },
];

// Dummy data for the user profile
export const dummyUser: User = {
  id: 'user123',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  contact: '+91 12345 67890',
};
