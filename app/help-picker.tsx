import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const keywordMap: { category: string; label: string; icon: string; keywords: string[] }[] = [
  {
    category: 'electrician',
    label: 'Electrician',
    icon: 'flash',
    keywords: ['wire', 'wiring', 'switch', 'socket', 'fan', 'light', 'bulb', 'mcb', 'fuse', 'shock', 'power', 'plug', 'geyser', 'short circuit'],
  },
  {
    category: 'plumber',
    label: 'Plumber',
    icon: 'water',
    keywords: ['leak', 'leaking', 'pipe', 'tap', 'faucet', 'water', 'drain', 'toilet', 'flush', 'bathroom', 'sink', 'blockage'],
  },
  {
    category: 'carpenter',
    label: 'Carpenter',
    icon: 'hammer',
    keywords: ['door', 'window', 'furniture', 'wood', 'cupboard', 'drawer', 'hinge', 'lock', 'table', 'chair', 'shelf'],
  },
  {
    category: 'painter',
    label: 'Painter',
    icon: 'color-palette',
    keywords: ['paint', 'wall', 'colour', 'color', 'crack', 'ceiling', 'peeling', 'damp'],
  },
  {
    category: 'ac-repair',
    label: 'AC Repair',
    icon: 'snow',
    keywords: ['ac', 'air conditioner', 'cooling', 'gas', 'compressor', 'not cooling', 'noise', 'remote'],
  },
  {
    category: 'cleaning',
    label: 'Home Cleaning',
    icon: 'sparkles',
    keywords: ['clean', 'cleaning', 'dust', 'pest', 'cockroach', 'sofa', 'carpet', 'deep clean'],
  },
];

export default function HelpPickerScreen() {
  const [query, setQuery] = useState('');
  const [matches, setMatches] = useState<typeof keywordMap>([]);
  const [searched, setSearched] = useState(false);
  const router = useRouter();

  const handleSearch = () => {
    const lower = query.toLowerCase();
    const found = keywordMap.filter((item) =>
      item.keywords.some((kw) => lower.includes(kw))
    );
    setMatches(found);
    setSearched(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Not sure what you need?</Text>
      </View>

      <ScrollView style={styles.body}>
        <Text style={styles.label}>Describe your problem in a few words</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. water is leaking from the ceiling"
          value={query}
          onChangeText={setQuery}
          multiline
        />

        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Find the right service</Text>
        </TouchableOpacity>

        {searched && (
          <View style={styles.results}>
            {matches.length === 0 ? (
              <Text style={styles.noMatch}>
                We couldn't match that automatically. Browse all categories on the home screen, or try describing it differently.
              </Text>
            ) : (
              <>
                <Text style={styles.resultsLabel}>This sounds like:</Text>
                {matches.map((m) => (
                  <TouchableOpacity
                    key={m.category}
                    style={styles.resultCard}
                    onPress={() => router.push(`/category/${m.category}` as any)}
                  >
                    <View style={styles.resultIconBox}>
                      <Ionicons name={m.icon as any} size={22} color="#1A73E8" />
                    </View>
                    <Text style={styles.resultText}>{m.label}</Text>
                    <Ionicons name="chevron-forward" size={18} color="#CCC" />
                  </TouchableOpacity>
                ))}
              </>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  body: { flex: 1, padding: 16 },
  label: { fontSize: 14, color: '#333', marginBottom: 10, fontWeight: '600' },
  input: {
    borderWidth: 1, borderColor: '#DDD', borderRadius: 12, padding: 14,
    fontSize: 15, minHeight: 80, textAlignVertical: 'top',
  },
  searchButton: {
    backgroundColor: '#1A73E8', borderRadius: 12, paddingVertical: 15,
    alignItems: 'center', marginTop: 16,
  },
  searchButtonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  results: { marginTop: 28 },
  resultsLabel: { fontSize: 14, fontWeight: '700', color: '#1A1A1A', marginBottom: 12 },
  noMatch: { fontSize: 14, color: '#888', lineHeight: 20 },
  resultCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA',
    borderRadius: 12, padding: 14, marginBottom: 10,
  },
  resultIconBox: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#F0F7FF',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  resultText: { flex: 1, fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
});