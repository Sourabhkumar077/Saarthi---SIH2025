import { User } from '../types';

// This file is kept for any static data that might be needed
// Most data is now fetched from the API

// Default user data structure (used for initialization)
export const defaultUser: User = {
  user_id: '',
  full_name: '',
  email: '',
  user_type: 'tourist',
};
