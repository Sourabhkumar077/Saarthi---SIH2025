import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Avatar, Button, Card, Divider } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    // Display a confirmation dialog before logging out
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "OK",
          onPress: () => logout()
        }
      ]
    );
  };

  const handleEditProfile = () => {
      Alert.alert("Edit Profile", "This feature is coming soon!");
  };

  if (!user) {
    return (
        <View style={styles.container}><Text>No user data found.</Text></View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <Avatar.Icon size={80} icon="account-circle" style={styles.avatar} />
        <Text variant="headlineMedium" style={styles.userName}>{user.name}</Text>
        <Text variant="titleMedium" style={styles.userEmail}>{user.email}</Text>
      </View>

      <Card style={styles.card}>
        <Card.Content>
            <View style={styles.infoRow}>
                <MaterialCommunityIcons name="email-outline" size={24} color={COLORS.primary} />
                <Text style={styles.infoText}>{user.email}</Text>
            </View>
            <Divider style={styles.divider} />
            <View style={styles.infoRow}>
                <MaterialCommunityIcons name="phone-outline" size={24} color={COLORS.primary} />
                <Text style={styles.infoText}>{user.contact}</Text>
            </View>
        </Card.Content>
      </Card>

      <Button
        icon="pencil"
        mode="contained"
        onPress={handleEditProfile}
        style={styles.button}
        >
        Edit Profile
      </Button>

      <Button
        icon="logout"
        mode="outlined"
        onPress={handleLogout}
        style={[styles.button, styles.logoutButton]}
        textColor={COLORS.accent}
        >
        Logout
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.padding,
    backgroundColor: COLORS.background,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: SIZES.padding * 2,
  },
  avatar: {
    backgroundColor: COLORS.primary,
  },
  userName: {
    marginTop: SIZES.padding,
    fontWeight: 'bold',
  },
  userEmail: {
    color: COLORS.textSecondary,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.padding * 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.padding,
  },
  infoText: {
    marginLeft: SIZES.padding,
    fontSize: 16,
  },
  divider: {
    marginVertical: 4,
  },
  button: {
    marginTop: SIZES.padding,
    borderRadius: SIZES.radius,
  },
  logoutButton: {
      borderColor: COLORS.accent,
  }
});

export default ProfileScreen;

