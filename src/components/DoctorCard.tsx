import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

interface DoctorCardProps {
  name: string;
  specialty: string;
  hospital: string;
  status: 'Available' | 'Unavailable';
  rating: number;
  minPrice: number;
  maxPrice: number;
  image: any; // You can use require('../assets/doctor.jpg') or { uri: '...' }
}

export default function DoctorCard({
  name,
  specialty,
  hospital,
  status,
  rating,
  minPrice,
  maxPrice,
  image,
}: DoctorCardProps) {
  return (
    <View style={styles.card}>
      {/* Doctor Info */}
      <View style={styles.doctorContainer}>
        <View style={styles.row}>
          <View style={styles.imageWrapper}>
            <Image source={image} style={styles.image} resizeMode="cover" />
          </View>

          <View style={styles.info}>
            <Text style={styles.name}>{name}</Text>

            <View style={styles.detailsRow}>
              <Text style={styles.specialty}>{specialty}</Text>
              <Text style={styles.hospital}> - {hospital}</Text>
            </View>

            <Text style={[styles.status, { color: status === 'Available' ? '#248A3D' : '#FF3B30' }]}>
              {status}
            </Text>

            <View style={styles.ratingContainer}>
              <MaterialIcons name="star" size={14} color="#FFCC00" />
              <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Pricing */}
      <View style={styles.priceContainer}>
        <Text style={styles.availability}>Mon–Fri</Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceText}>₦{minPrice.toLocaleString()}</Text>
          <Text style={styles.priceDash}> - </Text>
          <Text style={styles.priceText}>₦{maxPrice.toLocaleString()}</Text>
          <Text style={styles.priceUnit}> / hr</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    width: 320,
    height: 132,
    justifyContent: 'center',
  },
  doctorContainer: {
    backgroundColor: '#FCFCFC',
    borderRadius: 8,
    padding: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  imageWrapper: {
    width: 76,
    height: 76,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: 4,
  },
  name: {
    fontFamily: 'Montserrat',
    fontSize: 14,
    fontWeight: '500',
    color: '#1C1C1E',
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  specialty: {
    fontSize: 12,
    fontWeight: '500',
    color: '#0040DD',
  },
  hospital: {
    fontSize: 12,
    fontWeight: '500',
    color: '#AEAEB2',
  },
  status: {
    fontSize: 12,
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1C1C1E',
  },
  priceContainer: {
    borderTopWidth: 0.45,
    borderTopColor: '#AEAEB2',
    marginTop: 8,
    paddingTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  availability: {
    fontSize: 12,
    fontWeight: '500',
    color: '#3A3A3C',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  priceText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#242426',
  },
  priceDash: {
    fontSize: 12,
    color: '#242426',
  },
  priceUnit: {
    fontSize: 12,
    fontWeight: '500',
    color: '#242426',
  },
});
