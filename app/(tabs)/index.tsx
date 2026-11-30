import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const categories = [
  { id: 'electrician', name: 'Electrician', icon: 'flash', eta: '25 mins' },
  { id: 'plumber', name: 'Plumber', icon: 'water', eta: '20 mins' },
  { id: 'carpenter', name: 'Carpenter', icon: 'hammer', eta: null },
  { id: 'painter', name: 'Painter', icon: 'color-palette', eta: null },
  { id: 'ac-repair', name: 'AC Repair', icon: 'snow', eta: '25 mins' },
  { id: 'cleaning', name: 'Home Cleaning', icon: 'sparkles', eta: '30 mins' },
];

const emergencies = [
  { id: 'power-out', name: 'Power Outage', icon: 'flash-off' },
  { id: 'water-leak', name: 'Water Leak', icon: 'water' },
  { id: 'ac-not-cooling', name: 'AC Not Cooling', icon: 'thermometer' },
  { id: 'door-lock', name: 'Locked Out', icon: 'lock-closed' },
];

const reviews = [
  { name: 'Priya, Koramangala', text: 'Fixed my fan in 20 mins, exact price as shown.', rating: 5 },
  { name: 'Rahul, Whitefield', text: 'No haggling. Plumber arrived on time and did great work.', rating: 5 },
  { name: "Ayesha, HSR Layout", text: "Finally an app where the price doesn't change at the door.", rating: 5 },
];

const steps = [
  { id: 1, icon: 'apps', title: 'Pick a service', desc: 'Choose what you need help with' },
  { id: 2, icon: 'pricetag', title: 'See the price', desc: 'No hidden charges' },
  { id: 3, icon: 'checkmark-circle', title: 'Book a verified worker', desc: 'Rated and reviewed by real customers' },
];

const stats = [
  { id: 1, value: '500+', label: 'Jobs completed' },
  { id: 2, value: '4.8★', label: 'Average rating' },
  { id: 3, value: '50+', label: 'Verified workers' },
];

export default function HomeScreen() {
  const router = useRouter();
  const [area, setArea] = useState('Fetching location...');
  const [reviewIndex, setReviewIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadLocation();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => {
        setReviewIndex((prev) => (prev + 1) % reviews.length);
        Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const loadLocation = async () => {
    try {
      const lat = await AsyncStorage.getItem('userLat');
      const lng = await AsyncStorage.getItem('userLng');
      if (lat && lng) {
        const geocode = await Location.reverseGeocodeAsync({
          latitude: parseFloat(lat),
          longitude: parseFloat(lng),
        });
        if (geocode.length > 0) {
          const place = geocode[0];
          setArea(`${place.district || place.street || ''}, ${place.city || ''}`.trim());
        } else {
          setArea('Set your location');
        }
      } else {
        setArea('Set your location');
      }
    } catch (e) {
      setArea('Set your location');
    }
  };

  const currentReview = reviews[reviewIndex];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#1A73E8', '#4A9EFF']} style={styles.header}>
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.locationRow}>
            <Ionicons name="location-sharp" size={18} color="#fff" />
            <View style={{ marginLeft: 6, flex: 1 }}>
              <Text style={styles.brandText}>TrustFix</Text>
              <Text style={styles.locationText} numberOfLines={1}>{area}</Text>
            </View>
            <Ionicons name="chevron-down" size={16} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.profileBtn} onPress={() => router.push('/(tabs)/profile' as any)}>
            <Ionicons name="person" size={20} color="#1A73E8" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#999" />
          <Text style={styles.searchPlaceholder}>Search for 'fan repair'</Text>
        </View>

        <View style={styles.statsBar}>
          {stats.map((stat, index) => (
            <View key={stat.id} style={styles.statItem}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              {index < stats.length - 1 && <View style={styles.statDivider} />}
            </View>
          ))}
        </View>
      </LinearGradient>

      <ScrollView style={styles.body}>
        <TouchableOpacity style={styles.helpCard} onPress={() => router.push('/help-picker' as any)}>
          <View style={styles.helpIconBox}>
            <Ionicons name="help-circle" size={22} color="#1A73E8" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.helpTitle}>Not sure what you need?</Text>
            <Text style={styles.helpDesc}>Describe your problem and we'll point you right</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#CCC" />
        </TouchableOpacity>

        <View style={styles.emergencySection}>
          <View style={styles.emergencyHeader}>
            <Ionicons name="flash" size={16} color="#E53935" />
            <Text style={styles.emergencyTitle}>Need it fixed urgently?</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.emergencyRow}>
            {emergencies.map((e) => (
              <TouchableOpacity key={e.id} style={styles.emergencyChip}>
                <Ionicons name={e.icon as any} size={15} color="#C62828" style={{ marginRight: 6 }} />
                <Text style={styles.emergencyText}>{e.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Animated.View style={[styles.reviewCard, { opacity: fadeAnim }]}>
          <View style={styles.reviewStars}>
            {Array.from({ length: currentReview.rating }).map((_, i) => (
              <Ionicons key={i} name="star" size={13} color="#FFB800" />
            ))}
          </View>
          <Text style={styles.reviewText}>"{currentReview.text}"</Text>
          <Text style={styles.reviewName}>— {currentReview.name}</Text>
        </Animated.View>

        <Text style={styles.sectionLabel}>Book a trusted worker</Text>
        <View style={styles.grid}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.card}
              activeOpacity={0.7}
              onPress={() => router.push(`/category/${cat.id}` as any)}
            >
              <View style={styles.iconBox}>
                <Ionicons name={cat.icon as any} size={30} color="#1A73E8" />
                {cat.eta && (
                  <View style={styles.etaBadge}>
                    <Text style={styles.etaBadgeText}>{cat.eta}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.cardTitle}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionLabel}>How TrustFix works</Text>
        <View style={styles.stepsContainer}>
          {steps.map((step, index) => (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.stepIconBox}>
                <Ionicons name={step.icon as any} size={20} color="#1A73E8" />
              </View>
              <View style={styles.stepTextBox}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.desc}</Text>
              </View>
              {index < steps.length - 1 && <View style={styles.stepLine} />}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 20 },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  locationRow: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  brandText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  locationText: { color: '#E8F0FE', fontSize: 12, marginTop: 1 },
  profileBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', marginLeft: 12,
  },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13,
  },
  searchPlaceholder: { color: '#999', fontSize: 14, marginLeft: 8 },

  statsBar: {
    flexDirection: 'row', justifyContent: 'space-around',
    marginTop: 16, paddingTop: 4,
  },
  statItem: { alignItems: 'center', position: 'relative', flex: 1 },
  statValue: { color: '#fff', fontSize: 16, fontWeight: '800' },
  statLabel: { color: '#E8F0FE', fontSize: 10.5, marginTop: 2 },
  statDivider: {
    position: 'absolute', right: 0, top: 2, width: 1, height: 28,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },

  body: { flex: 1 },

  helpCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    marginHorizontal: 16, marginTop: 16, padding: 14, borderRadius: 14,
    borderWidth: 1, borderColor: '#E8ECF2', shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  helpIconBox: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#F0F7FF',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  helpTitle: { fontSize: 14.5, fontWeight: '700', color: '#1A1A1A' },
  helpDesc: { fontSize: 12, color: '#888', marginTop: 2 },

  emergencySection: { paddingTop: 18, paddingLeft: 16 },
  emergencyHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  emergencyTitle: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginLeft: 6 },
  emergencyRow: { paddingRight: 16 },
  emergencyChip: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF1F0',
    borderRadius: 20, paddingVertical: 8, paddingHorizontal: 12, marginRight: 10,
    borderWidth: 1, borderColor: '#FFD9D6',
  },
  emergencyText: { fontSize: 12.5, fontWeight: '600', color: '#C62828' },

  reviewCard: {
    backgroundColor: '#F0F7FF', marginHorizontal: 16, marginTop: 18,
    borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#DCEBFF',
  },
  reviewStars: { flexDirection: 'row', marginBottom: 6 },
  reviewText: { fontSize: 13, color: '#333', fontStyle: 'italic', lineHeight: 18 },
  reviewName: { fontSize: 11.5, color: '#1A73E8', fontWeight: '600', marginTop: 6 },

  sectionLabel: { fontSize: 15, fontWeight: '700', color: '#1A1A1A', paddingHorizontal: 16, paddingTop: 22 },
  grid: {
    flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingTop: 14,
  },
  card: { width: '31%', marginBottom: 22, alignItems: 'center' },
  iconBox: {
    width: '100%', aspectRatio: 1, backgroundColor: '#F2F2F7', borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8, position: 'relative',
  },
  etaBadge: {
    position: 'absolute', bottom: 6, backgroundColor: '#E8F8EF',
    borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2,
  },
  etaBadgeText: { fontSize: 10, fontWeight: '700', color: '#1DA35E' },
  cardTitle: { fontSize: 12.5, textAlign: 'center', color: '#1A1A1A', fontWeight: '500', lineHeight: 16 },

  stepsContainer: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 30 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', position: 'relative', paddingBottom: 24 },
  stepIconBox: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#F0F7FF',
    alignItems: 'center', justifyContent: 'center', marginRight: 14, zIndex: 2,
  },
  stepTextBox: { flex: 1, paddingTop: 8 },
  stepTitle: { fontSize: 14.5, fontWeight: '700', color: '#1A1A1A' },
  stepDesc: { fontSize: 12.5, color: '#888', marginTop: 2 },
  stepLine: {
    position: 'absolute', left: 20, top: 40, width: 1.5, height: 30,
    backgroundColor: '#DCEBFF',
  },
});