import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function RoleSelectScreen() {
  const router = useRouter();

  const selectRole = async (role: 'customer' | 'worker') => {
    await AsyncStorage.setItem('userRole', role);
    if (role === 'customer') {
      router.replace('/(tabs)' as any);
    } else {
      router.replace('/worker-home' as any);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Welcome to TrustFix</Text>
      <Text style={styles.subtitle}>How would you like to use the app?</Text>

      <TouchableOpacity style={styles.card} onPress={() => selectRole('customer')}>
        <View style={styles.iconBox}>
          <Ionicons name="home" size={28} color="#1A73E8" />
        </View>
        <Text style={styles.cardTitle}>I need a service</Text>
        <Text style={styles.cardDesc}>Book electricians, plumbers, and more at fixed prices</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => selectRole('worker')}>
        <View style={styles.iconBox}>
          <Ionicons name="construct" size={28} color="#1A73E8" />
        </View>
        <Text style={styles.cardTitle}>I provide a service</Text>
        <Text style={styles.cardDesc}>Get job requests and grow your business with TrustFix</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: '#1A1A1A', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#888', textAlign: 'center', marginTop: 8, marginBottom: 40 },
  card: {
    backgroundColor: '#F5F7FA', borderRadius: 16, padding: 20, marginBottom: 16,
    borderWidth: 1, borderColor: '#E8ECF2',
  },
  iconBox: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: '#F0F7FF',
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  cardDesc: { fontSize: 13, color: '#888', marginTop: 4, lineHeight: 18 },
});