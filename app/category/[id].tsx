import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const servicesData: Record<string, any[]> = {
  electrician: [
    { id: 'e-svc1', name: 'Switch / Socket Repair', price: 149, duration: '30 min' },
    { id: 'e-svc2', name: 'Fan Installation', price: 249, duration: '45 min' },
    { id: 'e-svc3', name: 'MCB / Fuse Box Repair', price: 349, duration: '1 hr' },
    { id: 'e-svc4', name: 'Geyser Installation', price: 399, duration: '1 hr' },
    { id: 'e-svc5', name: 'Full Home Wiring (per room)', price: 1499, duration: '3-4 hrs' },
  ],
  plumber: [
    { id: 'p-svc1', name: 'Tap / Faucet Repair', price: 199, duration: '30 min' },
    { id: 'p-svc2', name: 'Pipe Leakage Fix', price: 349, duration: '1 hr' },
    { id: 'p-svc3', name: 'Bathroom Fitting Installation', price: 899, duration: '2-3 hrs' },
  ],
  carpenter: [
    { id: 'c-svc1', name: 'Furniture Repair', price: 299, duration: '1 hr' },
    { id: 'c-svc2', name: 'Door / Window Fitting', price: 599, duration: '2 hrs' },
  ],
  painter: [
    { id: 'pt-svc1', name: 'Single Room Painting', price: 2499, duration: '1 day' },
    { id: 'pt-svc2', name: 'Wall Touch-up', price: 399, duration: '1-2 hrs' },
  ],
  'ac-repair': [
    { id: 'ac-svc1', name: 'AC Servicing', price: 499, duration: '1 hr' },
    { id: 'ac-svc2', name: 'Gas Refill', price: 1499, duration: '1-2 hrs' },
  ],
  cleaning: [
    { id: 'cl-svc1', name: 'Full Home Cleaning', price: 999, duration: '3 hrs' },
    { id: 'cl-svc2', name: 'Kitchen Deep Clean', price: 499, duration: '1.5 hrs' },
  ],
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const services = servicesData[id as string] || [];
  const categoryName = (id as string)
    ?.split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: categoryName }} />
      <ScrollView style={styles.list}>
        {services.length === 0 ? (
          <Text style={styles.empty}>No services found in this category yet.</Text>
        ) : (
          services.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={styles.card}
              onPress={() => router.push(`/service/${s.id}?category=${id}` as any)}
            >
              <View style={styles.info}>
                <Text style={styles.name}>{s.name}</Text>
                <View style={styles.metaRow}>
                  <Ionicons name="time-outline" size={13} color="#888" />
                  <Text style={styles.meta}>{s.duration}</Text>
                </View>
              </View>
              <View style={styles.priceBox}>
                <Text style={styles.price}>₹{s.price}</Text>
                <Ionicons name="chevron-forward" size={18} color="#CCC" />
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  list: { padding: 16 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
  card: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  info: { flex: 1 },
  name: { fontSize: 15.5, fontWeight: '600', color: '#1A1A1A' },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  meta: { fontSize: 12.5, color: '#888', marginLeft: 4 },
  priceBox: { flexDirection: 'row', alignItems: 'center' },
  price: { fontSize: 16, fontWeight: '700', color: '#1A73E8', marginRight: 4 },
});