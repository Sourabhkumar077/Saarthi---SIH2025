import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';

const Stack = createNativeStackNavigator();

// This navigator handles the authentication flow. It includes screens for logging in
// and signing up. Once the user is authenticated, the AppNavigator will switch
// to the MainNavigator.
const AuthNavigator = () => {
  return (
    // 'headerShown: false' provides a cleaner, more app-like look for the auth flow.
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;

