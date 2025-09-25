import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Card, FAB } from 'react-native-paper';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { COLORS, SIZES } from '../constants/theme';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';

const HomeScreen = () => {
  const { user } = useAuth();
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [region, setRegion] = useState<Region | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSendingSOS, setIsSendingSOS] = useState(false);
  const [riskZones, setRiskZones] = useState<Array<{ id: string; name: string; latitude: number; longitude: number; radius_meters: number; risk_level: string; }>>([]);
  const [zoneStatus, setZoneStatus] = useState<{ message: string; color: string; } | null>(null);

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

      // fetch risk zones once
      try {
        const res = await apiClient.get('/tourist/risk-zones');
        setRiskZones(res.data || []);
      } catch (e) {
        // ignore silently for MVP
      }

      // start a simple watcher to update geofence status
      await Location.watchPositionAsync({ accuracy: Location.Accuracy.Balanced, distanceInterval: 50 }, (loc) => {
        setLocation(loc as any);
        updateGeofenceStatus(loc.coords.latitude, loc.coords.longitude);
      });
    })();
  }, []);

  const haversineMeters = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const toRad = (v: number) => (v * Math.PI) / 180;
    const R = 6371000; // meters
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const updateGeofenceStatus = (lat: number, lon: number) => {
    if (!riskZones || riskZones.length === 0) {
      setZoneStatus({ message: 'You are in a Safe Zone', color: COLORS.primary });
      return;
    }
    let current: { message: string; color: string; } = { message: 'You are in a Safe Zone', color: COLORS.primary };
    for (const zone of riskZones) {
      const dist = haversineMeters(lat, lon, zone.latitude, zone.longitude);
      if (dist <= zone.radius_meters) {
        if (zone.risk_level === 'Restricted') {
          current = { message: `Restricted Area: ${zone.name}`, color: '#b00020' };
          break;
        }
        if (zone.risk_level === 'High') {
          current = { message: `High-Risk Zone: ${zone.name}`, color: COLORS.accent };
          // keep checking for Restricted, but otherwise okay
        } else if (zone.risk_level === 'Medium' && current.message === 'You are in a Safe Zone') {
          current = { message: `Caution: ${zone.name}`, color: '#f39c12' };
        }
      }
    }
    setZoneStatus(current);
  };

  const handleSOS = useCallback(async () => {
    if (!user) {
      Alert.alert('Not Logged In', 'Please login to send an SOS.');
      return;
    }
    setIsSendingSOS(true);
    try {
      const coords = location?.coords;
      await apiClient.post(`/tourist/sos`, {
        message: 'User triggered SOS from mobile app',
        latitude: coords ? String(coords.latitude) : undefined,
        longitude: coords ? String(coords.longitude) : undefined,
      }, { params: { tourist_id: user.user_id } });
      Alert.alert('SOS Sent', 'Your SOS has been sent to nearby authorities and tourists.');
    } catch (e: any) {
      Alert.alert('SOS Failed', e?.response?.data?.detail || 'Could not send SOS.');
    } finally {
      setIsSendingSOS(false);
    }
  }, [user, location]);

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
          <Text variant="titleMedium" style={[styles.cardTitle, { color: zoneStatus?.color || COLORS.primary }]}>
            {zoneStatus?.message || 'You are in a Safe Zone'}
          </Text>
          <Text style={styles.cardSubtitle}>Last updated: just now</Text>
        </Card.Content>
      </Card>

      <FAB
        icon="alert-octagon"
        style={styles.fab}
        color={COLORS.surface}
        onPress={handleSOS}
        label={isSendingSOS ? 'Sending...' : 'SOS'}
        disabled={isSendingSOS}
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
