import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import MainNavigator from './MainNavigator';
import AuthNavigator from './AuthNavigator';
import { COLORS } from '../constants/theme';

// This component acts as the main router for the application.
// It checks the authentication state from the AuthContext and conditionally
// renders either the authentication flow (Login/Signup) or the main app (Tab Navigator).
const AppNavigator = () => {
  const { user, isLoading } = useAuth();

  // If the authentication state is still loading (e.g., checking async storage),
  // show a central loading spinner to prevent screen flicker.
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  // If a user object exists, they are authenticated, so show the main app.
  // Otherwise, show the authentication screens.
  return user ? <MainNavigator /> : <AuthNavigator />;
};

export default AppNavigator;

