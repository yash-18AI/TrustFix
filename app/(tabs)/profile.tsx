import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const [phone, setPhone] = useState('');
  const router = useRouter();

  useEffect(() => {
    AsyncStorage.getItem('userPhone').then((val) => setPhone(val || ''));
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.clear();
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{phone.charAt(0) || 'U'}</Text>
      </View>
      <Text style={styles.phone}>+91 {phone}</Text>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', alignItems: 'center', paddingTop: 60 },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#1A73E8',
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  phone: { fontSize: 18, fontWeight: '600', color: '#1A1A1A', marginBottom: 40 },
  logoutButton: {
    borderWidth: 1, borderColor: '#E53935', borderRadius: 10,
    paddingVertical: 12, paddingHorizontal: 32,
  },
  logoutText: { color: '#E53935', fontWeight: '600', fontSize: 15 },
});