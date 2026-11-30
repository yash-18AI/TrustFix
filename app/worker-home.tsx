import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function WorkerHomeScreen() {
  const router = useRouter();

  const handleLogout = async () => {
    await AsyncStorage.clear();
    router.replace('/login' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name="construct" size={48} color="#1A73E8" />
      <Text style={styles.title}>Worker Dashboard</Text>
      <Text style={styles.subtitle}>Coming soon — job requests, earnings, and more will appear here.</Text>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 20, fontWeight: '700', color: '#1A1A1A', marginTop: 16 },
  subtitle: { fontSize: 14, color: '#888', textAlign: 'center', marginTop: 8, marginBottom: 32 },
  logoutButton: {
    borderWidth: 1, borderColor: '#E53935', borderRadius: 10,
    paddingVertical: 12, paddingHorizontal: 32,
  },
  logoutText: { color: '#E53935', fontWeight: '600', fontSize: 15 },
});