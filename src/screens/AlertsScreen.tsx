import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Text, Card, Chip, Divider, ActivityIndicator } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import apiClient from '../api/client';
import { Alert } from '../types';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';


const AlertsScreen = () => {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAlerts = async () => {
    if (!user) return;
    
    try {
      const response = await apiClient.get(`/tourist/alerts/${user.user_id}`);
      setAlerts(response.data);
    } catch (error) {
      console.error("Error fetching alerts:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, [user]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchAlerts();
  };

  // Renders each alert item in the list
  const renderItem = ({ item }: { item: Alert }) => (
    <Card style={styles.card}>
      <Card.Title
        title={item.title}
        titleVariant='titleMedium'
        subtitle={`${item.category} • ${item.distance || 'Unknown distance'}`}
        left={(props) => <MaterialCommunityIcons {...props} name="alert-circle-outline" size={24} color={COLORS.accent} />}
      />
      <Card.Content>
        <Chip 
            icon={item.status === 'Active' ? 'broadcast' : 'check-circle'}
            style={[styles.chip, {backgroundColor: item.status === 'Active' ? COLORS.accent : 'green'}]}
            textStyle={styles.chipText}
        >
          {item.status}
        </Chip>
      </Card.Content>
    </Card>
  );
  
  // Renders a message when the list of alerts is empty
  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
        <MaterialCommunityIcons name="shield-check-outline" size={64} color={COLORS.placeholder} />
        <Text style={styles.emptyText}>No alerts in your area.</Text>
        <Text style={styles.emptySubtext}>It's all clear for now!</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading alerts...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={alerts}
        renderItem={renderItem}
        keyExtractor={(item) => item.alert_id}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={<Text variant="headlineSmall" style={styles.header}>Nearby Alerts</Text>}
        ListEmptyComponent={ListEmptyComponent}
        ItemSeparatorComponent={() => <View style={{height: 10}} />}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContainer: {
    padding: SIZES.padding,
  },
  header: {
    fontWeight: 'bold',
    marginBottom: SIZES.padding,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
  },
  chip: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  chipText:{
    color: COLORS.surface,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '40%',
  },
  emptyText: {
    marginTop: SIZES.padding,
    fontSize: 18,
    color: COLORS.textSecondary,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.placeholder,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: SIZES.padding,
    color: COLORS.textSecondary,
  }
});

export default AlertsScreen;
