// src/components/AppointmentCard.tsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AppointmentCard({
  provider,
  time,
  location,
  onJoin,
}: {
  provider: string;
  time: string;
  location: string;
  onJoin?: () => void;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.provider}>{provider}</Text>
      <Text style={styles.details}>{time}</Text>
      <Text style={styles.details}>{location}</Text>
      <TouchableOpacity style={styles.joinBtn} onPress={onJoin} activeOpacity={0.85}>
        <Text style={styles.joinText}>Join</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 260,
    backgroundColor: '#fff',
    marginRight: 12,
    marginVertical: 8,
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  provider: { fontSize: 15, fontWeight: '700', marginBottom: 6 },
  details: { color: '#666', fontSize: 13, marginBottom: 4 },
  joinBtn: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#0031AA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  joinText: { color: '#fff', fontWeight: '700' },
});
