import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { TextInput, Button, Text, ActivityIndicator, Menu, Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type DocumentType = 'Passport' | 'Driving License' | 'National ID' | 'Other';

const SignupScreen = () => {
  const navigation = useNavigation();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);
  
  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [documentType, setDocumentType] = useState<DocumentType>('Passport');
  const [documentNumber, setDocumentNumber] = useState('');
  const [nationality, setNationality] = useState('');
  const [tripStart, setTripStart] = useState('');
  const [tripEnd, setTripEnd] = useState('');
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
  
  // Menu states
  const [documentMenuVisible, setDocumentMenuVisible] = useState(false);

  const openDocumentMenu = () => setDocumentMenuVisible(true);
  const closeDocumentMenu = () => setDocumentMenuVisible(false);

  const selectDocumentType = (type: DocumentType) => {
    setDocumentType(type);
    closeDocumentMenu();
  };

  const handleSignup = async () => {
    if (!fullName || !email || !password || !documentNumber || !nationality || 
        !tripStart || !tripEnd || !emergencyContactName || !emergencyContactPhone) {
      alert('Please fill in all required fields.');
      return;
    }
    
    setLoading(true);
    try {
      await signup({
        full_name: fullName,
        email: email,
        password: password,
        document_type: documentType,
        document_number: documentNumber,
        nationality: nationality,
        trip_start: tripStart,
        trip_end: tripEnd,
        emergency_contact_name: emergencyContactName,
        emergency_contact_phone: emergencyContactPhone
      });
    } catch (error) {
      alert('Signup Failed. The email might already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.headerContainer}>
            <MaterialCommunityIcons name="account-plus" size={80} color={COLORS.primary} />
            <Text variant="headlineLarge" style={styles.title}>Create Account</Text>
            <Text variant="titleMedium" style={styles.subtitle}>Join the Saarthi community</Text>
        </View>

        <View style={styles.formContainer}>
          <TextInput
            label="Full Name *"
            value={fullName}
            onChangeText={setFullName}
            style={styles.input}
            left={<TextInput.Icon icon="account" />}
          />
          <TextInput
            label="Email *"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            left={<TextInput.Icon icon="email" />}
          />
          <TextInput
            label="Password *"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
            left={<TextInput.Icon icon="lock" />}
          />
          
          <Menu
            visible={documentMenuVisible}
            onDismiss={closeDocumentMenu}
            anchor={
              <Button icon="chevron-down" mode="outlined" onPress={openDocumentMenu} style={styles.menuButton}>
                Document Type: {documentType}
              </Button>
            }
            style={styles.menu}
          >
            <Menu.Item onPress={() => selectDocumentType('Passport')} title="Passport" />
            <Divider />
            <Menu.Item onPress={() => selectDocumentType('Driving License')} title="Driving License" />
            <Divider />
            <Menu.Item onPress={() => selectDocumentType('National ID')} title="National ID" />
            <Divider />
            <Menu.Item onPress={() => selectDocumentType('Other')} title="Other" />
          </Menu>
          
          <TextInput
            label="Document Number *"
            value={documentNumber}
            onChangeText={setDocumentNumber}
            style={styles.input}
            left={<TextInput.Icon icon="card-account-details" />}
          />
          <TextInput
            label="Nationality *"
            value={nationality}
            onChangeText={setNationality}
            style={styles.input}
            left={<TextInput.Icon icon="flag" />}
          />
          <TextInput
            label="Trip Start Date (YYYY-MM-DD) *"
            value={tripStart}
            onChangeText={setTripStart}
            style={styles.input}
            placeholder="2024-01-01"
            left={<TextInput.Icon icon="calendar-start" />}
          />
          <TextInput
            label="Trip End Date (YYYY-MM-DD) *"
            value={tripEnd}
            onChangeText={setTripEnd}
            style={styles.input}
            placeholder="2024-01-15"
            left={<TextInput.Icon icon="calendar-end" />}
          />
          <TextInput
            label="Emergency Contact Name *"
            value={emergencyContactName}
            onChangeText={setEmergencyContactName}
            style={styles.input}
            left={<TextInput.Icon icon="account-heart" />}
          />
          <TextInput
            label="Emergency Contact Phone *"
            value={emergencyContactPhone}
            onChangeText={setEmergencyContactPhone}
            style={styles.input}
            keyboardType="phone-pad"
            left={<TextInput.Icon icon="phone" />}
          />
          
          <Button
            mode="contained"
            onPress={handleSignup}
            style={styles.button}
            labelStyle={styles.buttonLabel}
            disabled={loading}
          >
            {loading ? <ActivityIndicator animating={true} color={COLORS.surface} /> : 'Sign Up'}
          </Button>
          <Button
            mode="text"
            onPress={() => navigation.goBack()}
            style={styles.switchButton}
            textColor={COLORS.primary}
          >
            Already have an account? Login
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SIZES.padding * 2,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    marginTop: SIZES.padding,
    color: COLORS.text,
    fontWeight: 'bold',
  },
  subtitle: {
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  formContainer: {
    width: '100%',
  },
  input: {
    marginBottom: SIZES.padding,
    backgroundColor: COLORS.surface,
  },
  button: {
    marginTop: SIZES.padding,
    paddingVertical: 8,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.primary,
  },
  buttonLabel: {
    fontSize: 16,
  },
  switchButton: {
    marginTop: SIZES.padding,
  },
  menuButton: {
    marginBottom: SIZES.padding,
    borderColor: COLORS.border,
  },
  menu: {
    width: '92%',
  },
});

export default SignupScreen;
