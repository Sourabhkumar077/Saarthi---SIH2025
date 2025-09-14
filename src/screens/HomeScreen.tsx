import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Card, FAB } from 'react-native-paper';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { COLORS, SIZES } from '../constants/theme';

const HomeScreen = () => {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [region, setRegion] = useState<Region | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    // This self-invoking async function requests location permissions and the user's current location.
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        Alert.alert(
            "Permission Denied", 
            "Please enable location services to use the map feature.",
            [{ text: "OK" }]
        );
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
      setRegion({
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
      })
    })();
  }, []);

  return (
    <View style={styles.container}>
      {region ? (
        <MapView style={styles.map} initialRegion={region}>
            {location && (
                <Marker
                    coordinate={{
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                    }}
                    title="Your Location"
                    pinColor={COLORS.primary}
                />
            )}
        </MapView>
      ) : (
        <View style={styles.loadingContainer}>
            <Text>Loading Map...</Text>
        </View>
      )}

      <Card style={styles.statusCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.cardTitle}>You are in a Safe Zone</Text>
          <Text style={styles.cardSubtitle}>Last updated: just now</Text>
        </Card.Content>
      </Card>

      <FAB
        icon="alert-octagon"
        style={styles.fab}
        color={COLORS.surface}
        onPress={() => Alert.alert("SOS", "SOS signal would be sent to emergency contacts.")}
        label="SOS"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusCard: {
    position: 'absolute',
    top: 60,
    left: SIZES.padding,
    right: SIZES.padding,
    borderRadius: SIZES.radius,
    elevation: 4,
    backgroundColor: COLORS.surface
  },
  cardTitle: {
      fontWeight: 'bold',
      color: COLORS.primary
  },
  cardSubtitle: {
      color: COLORS.textSecondary,
      fontSize: 12,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.accent,
    borderRadius: 28,
  },
});

export default HomeScreen;
