import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, ScrollView } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, radii, spacing } from '../../theme';
import { addTripLocal } from '../../api/trips';

export default function AddTripScreen() {
  const [origin, setOrigin] = useState('Greater Noida');
  const [destination, setDestination] = useState('Delhi');
  const [start, setStart] = useState('2025-09-20 08:00');
  const [end, setEnd] = useState('2025-09-20 10:00');
  const [mode, setMode] = useState('Car');
  const [vehicle, setVehicle] = useState('Sedan');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setLoading(true);
      await addTripLocal({
        origin,
        destination,
        start_time: start,
        end_time: end,
        mode_of_travel: mode,
        vehicle_type: vehicle,
        accompanying_travellers: [
          { name: 'Riya Sharma', phone_number: '9876543210' },
          { name: 'Aman Verma', phone_number: '9123456780' },
        ],
      });
      Alert.alert('Success', 'Trip added successfully');
    } catch (e: any) {
      Alert.alert('Error', e?.response?.data?.message || e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Plan New Trip</Text>
      <TextInput style={styles.input} value={origin} onChangeText={setOrigin} placeholder="Origin" />
      <TextInput style={styles.input} value={destination} onChangeText={setDestination} placeholder="Destination" />
      <TextInput style={styles.input} value={start} onChangeText={setStart} placeholder="Start Time (YYYY-MM-DD HH:mm)" />
      <TextInput style={styles.input} value={end} onChangeText={setEnd} placeholder="End Time (YYYY-MM-DD HH:mm)" />
      <TextInput style={styles.input} value={mode} onChangeText={setMode} placeholder="Mode of Travel" />
      <TextInput style={styles.input} value={vehicle} onChangeText={setVehicle} placeholder="Vehicle Type" />
      <PrimaryButton title={loading ? 'Saving...' : 'Add Trip'} onPress={submit} disabled={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, backgroundColor: colors.background },
  title: { fontSize: 20, fontWeight: '700', marginBottom: spacing.md },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
});
