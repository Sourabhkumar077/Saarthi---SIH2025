import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, Chip, Divider } from 'react-native-paper';
import { Incident } from '../types';
import { dummyIncidents } from '../constants/data';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';


const AlertsScreen = () => {
    // Renders each incident item in the list
  const renderItem = ({ item }: { item: Incident }) => (
    <Card style={styles.card}>
      <Card.Title
        title={item.title}
        titleVariant='titleMedium'
        subtitle={`${item.category} • ${item.distance}`}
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

  return (
    <View style={styles.container}>
      <FlatList
        data={dummyIncidents}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={<Text variant="headlineSmall" style={styles.header}>Nearby Alerts</Text>}
        ListEmptyComponent={ListEmptyComponent}
        ItemSeparatorComponent={() => <View style={{height: 10}} />}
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
  }
});

export default AlertsScreen;
