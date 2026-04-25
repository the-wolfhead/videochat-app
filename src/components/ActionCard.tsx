// src/components/ActionCard.tsx
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function ActionCard({ title, icon, onPress }: { title: string; icon: any; onPress?: () => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={icon} style={styles.icon} />
      <Text style={styles.title} numberOfLines={2}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 120,
    height: 120,
    backgroundColor: '#fff',
    marginRight: 12,
    marginVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  icon: { width: 44, height: 44, marginBottom: 8, resizeMode: 'contain' },
  title: { fontSize: 13, textAlign: 'center', color: '#222', fontWeight: '600' },
});
