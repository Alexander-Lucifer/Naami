import React from 'react';
import { View, Text, StyleSheet, Image, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, radii, spacing, typography } from '../../theme';
import PrimaryButton from '../../components/PrimaryButton';

// Optional: Place your Image 3 as assets/home.png and set it to avatar source below.

const recent = [
  { id: '1', title: 'Trip to Paris', date: '2023-08-15', image: 'https://picsum.photos/seed/1/200/100' },
  { id: '2', title: 'Booking in Rome', date: '2023-07-20', image: 'https://picsum.photos/seed/2/200/100' },
];

export default function HomeScreen() {
  const navigation: any = useNavigation();
  return (
    <FlatList
      contentContainerStyle={styles.container}
      ListHeaderComponent={
        <>
          <View style={styles.headerRow}>
            <View style={styles.avatar} />
            <Text style={styles.greet}>Hi, Amelia</Text>
          </View>

          <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>My Stats</Text>
          <View style={styles.grid}>
            <StatCard label="Total Distance" value="12,000 km" />
            <StatCard label="Trips Made" value="15 Trips" />
            <StatCard label="Coins Earned" value="1,200 Coins" />
            <StatCard label="Reward Progress" value="75% to Next Reward" />
          </View>

          <Text style={[typography.subtitle, { marginVertical: spacing.sm }]}>Actions</Text>
          <View style={styles.actions}>
            <PrimaryButton title="Plan New Trip" onPress={() => navigation.navigate('Trips')} style={{ flex: 1 }} />
            <PrimaryButton title="Book Now" onPress={() => navigation.navigate('Trips')} style={{ flex: 1 }} />
          </View>
          <View style={styles.actions}>
            <PrimaryButton title="View Itinerary" onPress={() => navigation.navigate('Bookings')} style={{ flex: 1 }} />
            <PrimaryButton title="Live Map" onPress={() => navigation.navigate('Map')} style={{ flex: 1 }} />
          </View>

          <Text style={[typography.subtitle, { marginVertical: spacing.sm }]}>Recent Activity</Text>
        </>
      }
      data={recent}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.recentItem}>
          <Image source={{ uri: item.image }} style={styles.recentImg} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '600' }}>{item.title}</Text>
            <Text style={{ color: colors.mutedText }}>{item.date}</Text>
          </View>
        </View>
      )}
    />
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.card}>
      <Text style={{ fontWeight: '700' }}>{value}</Text>
      <Text style={{ color: colors.mutedText }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: colors.background, padding: spacing.lg },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#eee' },
  greet: { marginLeft: spacing.md, ...typography.title },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  card: {
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    padding: spacing.md,
    width: '47%',
    marginBottom: spacing.md,
    borderColor: colors.border,
    borderWidth: 1,
  },
  actions: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  recentItem: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radii.lg,
    borderColor: colors.border,
    borderWidth: 1,
    marginBottom: spacing.md,
  },
  recentImg: { width: 80, height: 50, borderRadius: radii.md, backgroundColor: '#eee' },
});
