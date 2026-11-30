import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function OtpScreen() {
  const [otp, setOtp] = useState('');
  const router = useRouter();
  const { phone } = useLocalSearchParams();

  const handleVerify = async () => {
    if (otp.length !== 4) {
      alert('Enter the 4-digit code');
      return;
    }

   await AsyncStorage.setItem('userPhone', phone as string);
    await AsyncStorage.setItem('isLoggedIn', 'true');

    router.replace('/role-select' as any);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify your number</Text>
      <Text style={styles.subtitle}>Enter the 4-digit code sent to +91 {phone}</Text>

      <TextInput
        style={styles.otpInput}
        placeholder="0000"
        keyboardType="number-pad"
        maxLength={4}
        value={otp}
        onChangeText={setOtp}
        textAlign="center"
      />

      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verify & Continue</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>(Testing mode: any 4-digit number works)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#888', textAlign: 'center', marginTop: 8, marginBottom: 40 },
  otpInput: {
    borderWidth: 1, borderColor: '#DDD', borderRadius: 10, fontSize: 28,
    letterSpacing: 12, paddingVertical: 16, marginBottom: 24,
  },
  button: { backgroundColor: '#1A73E8', borderRadius: 10, paddingVertical: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  hint: { textAlign: 'center', color: '#AAA', fontSize: 12, marginTop: 16 },
});