import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const router = useRouter();

  const handleSendOtp = () => {
    if (phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }
    router.push(`/otp?phone=${phone}` as any);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.logo}>TrustFix</Text>
      <Text style={styles.tagline}>Fixed prices. Verified workers.</Text>

      <Text style={styles.label}>Enter your phone number</Text>
      <View style={styles.phoneRow}>
        <Text style={styles.prefix}>+91</Text>
        <TextInput
          style={styles.input}
          placeholder="9876543210"
          keyboardType="number-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  logo: { fontSize: 32, fontWeight: 'bold', color: '#1A73E8', textAlign: 'center' },
  tagline: { fontSize: 14, color: '#888', textAlign: 'center', marginBottom: 48 },
  label: { fontSize: 15, color: '#333', marginBottom: 8 },
  phoneRow: {
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#DDD',
    borderRadius: 10, paddingHorizontal: 14, marginBottom: 24,
  },
  prefix: { fontSize: 16, color: '#333', marginRight: 8, fontWeight: '600' },
  input: { flex: 1, fontSize: 16, paddingVertical: 14, color: '#1A1A1A' },
  button: { backgroundColor: '#1A73E8', borderRadius: 10, paddingVertical: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});