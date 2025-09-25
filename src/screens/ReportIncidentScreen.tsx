import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text, Menu, ActivityIndicator, Divider } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import apiClient from '../api/client';
import { COLORS, SIZES } from '../constants/theme';

type Category = 'Theft' | 'Harassment' | 'Medical' | 'Accident';

const ReportIncidentScreen = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Theft');
  const [menuVisible, setMenuVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const openMenu = () => setMenuVisible(true);
  const closeMenu = () => setMenuVisible(false);

  const selectCategory = (selectedCategory: Category) => {
    setCategory(selectedCategory);
    closeMenu();
  };

  const handleSubmit = async () => {
    if (!title || !description) {
      Alert.alert("Incomplete Form", "Please fill out all fields.");
      return;
    }
    
    if (!user) {
      Alert.alert("Error", "Please log in to report an incident.");
      return;
    }
    
    setLoading(true);
    try {
      const response = await apiClient.post('/tourist/incidents', {
        title,
        description,
        category,
        latitude: null, // You can add location tracking here
        longitude: null
      }, {
        params: { tourist_id: user.user_id }
      });
      
      Alert.alert("Success", "Incident reported successfully.");
      // Reset form
      setTitle('');
      setDescription('');
      setCategory('Theft');
    } catch (error: any) {
      console.error("Error reporting incident:", error);
      Alert.alert("Error", "Failed to report incident. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text variant="headlineSmall" style={styles.header}>Report an Incident</Text>
      <Text style={styles.subHeader}>Your report helps keep the community safe.</Text>

      <TextInput
        label="Incident Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        mode="outlined"
      />

      <TextInput
        label="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
        mode="outlined"
        multiline
        numberOfLines={4}
      />

      <Menu
        visible={menuVisible}
        onDismiss={closeMenu}
        anchor={
          <Button icon="chevron-down" mode="outlined" onPress={openMenu} style={styles.menuButton}>
            Category: {category}
          </Button>
        }
        style={styles.menu}
      >
        <Menu.Item onPress={() => selectCategory('Theft')} title="Theft" />
        <Divider />
        <Menu.Item onPress={() => selectCategory('Harassment')} title="Harassment" />
         <Divider />
        <Menu.Item onPress={() => selectCategory('Medical')} title="Medical" />
         <Divider />
        <Menu.Item onPress={() => selectCategory('Accident')} title="Accident" />
      </Menu>

      <Button
        mode="contained"
        onPress={handleSubmit}
        style={styles.submitButton}
        disabled={loading}
      >
        {loading ? <ActivityIndicator animating={true} color={COLORS.surface} /> : 'Submit Report'}
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    padding: SIZES.padding,
  },
  header: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subHeader: {
    color: COLORS.textSecondary,
    marginBottom: SIZES.padding * 2,
  },
  input: {
    marginBottom: SIZES.padding,
  },
  menuButton: {
    marginBottom: SIZES.padding * 2,
    borderColor: COLORS.border,
  },
  menu: {
    width: '92%',
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    borderRadius: SIZES.radius,
  },
});

export default ReportIncidentScreen;
