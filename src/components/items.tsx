import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity } from 'react-native';

const items = [
  {
    id: '1',
    label: 'Book consultation with a doctor',
    backgroundColor: '#0040DD',
    icon: require('../../assets/stethoscope.png'), // replace with your icon
  },
  {
    id: '2',
    label: 'Book a hospital/clinic appointment',
    backgroundColor: '#0071A4',
    icon: require('../../assets/home_health.png'), 
  },
  {
    id: '3',
    label: 'Book a Labs/diagnostic clinic appointment',
    backgroundColor: '#3634A3',
    icon: require('../../assets/biotech.png'), 
  },
  {
    id: '4',
    label: 'Find a pharmacy near you',
    backgroundColor: '#248A3D',
    icon: require('../../assets/biotech.png'),  
  },
];

const Items = () => {
  return (
    <FlatList
      data={items}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={[styles.card, { backgroundColor: item.backgroundColor }]}>
          <Image source={item.icon} style={styles.icon} />
          <Text style={styles.label}>{item.label}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    gap: 8,
    marginTop: 4,
  },
  card: {
    width: 114,
    height: 68,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  icon: {
    width: 20,
    height: 20,
    marginBottom: 4,
  },
  label: {
    fontFamily: 'Montserrat',
    fontWeight: '600',
    fontSize: 8,
    lineHeight: 12,
    textAlign: 'center',
    color: '#F2F2F7',
  },
});

export default Items;
