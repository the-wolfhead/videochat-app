import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuthStore } from '../src/store/useAuthStore';


export default function ProfileScreen() {
  const { user } = useAuthStore(); // Pulls the logged-in user data
  // Example user: { firstName, lastName, email, gender, dob, address, phone }
    const router = useRouter();


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Profile</Text>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={{ alignItems: 'center', paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <Image
            source={
              user?.avatar
                ? { uri: user.avatar }
                : require('../assets/avatar.png')
            }
            style={styles.avatar}
          />
          <Text style={styles.nameText}>
            {user?.firstName} {user?.lastName}
          </Text>
        </View>

        {/* User Info */}
        <View style={styles.infoContainer}>
          <InfoItem label="Email Address" value={user?.email || 'Not set'} />
          <InfoItem label="First Name" value={user?.firstName || 'Not set'} />
          <InfoItem label="Last Name" value={user?.lastName || 'Not set'} />
          <InfoItem label="Date of Birth" value={user?.dob || 'Not set'} />
          <InfoItem label="Sex" value={user?.gender || 'Not set'} />
          <InfoItem label="Address" value={user?.address || 'Not set'} />
          <InfoItem label="Phone Number" value={user?.phone || 'Not set'} />
        </View>

        {/* Sub accounts */}
        <TouchableOpacity style={styles.rowButton}>
          <Text style={styles.rowTitle}>Sub accounts</Text>
          <Text style={styles.rowSubtitle}>Notifications</Text>
        </TouchableOpacity>

        {/* Close account */}
        <TouchableOpacity style={styles.closeAccount}>
          <Text style={styles.closeTitle}>Close Account</Text>
          <Text style={styles.closeSubtitle}>Deactivate your ZHS account</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

/** --- small reusable component for label/value --- */
const InfoItem = ({ label, value }) => (
  <View style={styles.infoItem}>
    <Text style={styles.valueText}>{value}</Text>
    <Text style={styles.labelText}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBFBFD',
  },
  header: {
    width: '100%',
    height: 64,
    backgroundColor: '#0031AA',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 24,
  },
  backButton: {
    marginRight: 12,
  },
  headerText: {
    fontFamily: 'Montserrat',
    fontWeight: '600',
    fontSize: 16,
    color: '#FFFFFF',
  },
  scrollContainer: {
    marginTop: 64,
    width: '100%',
  },
  avatarContainer: {
    alignItems: 'center',
    marginVertical: 24,
    gap: 8,
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: '#E5E5E5',
  },
  nameText: {
    fontFamily: 'Montserrat',
    fontWeight: '500',
    fontSize: 14,
    color: '#242426',
  },
  infoContainer: {
    width: '88%',
    gap: 12,
  },
  infoItem: {
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E1E1E1',
  },
  valueText: {
    fontFamily: 'Montserrat',
    fontWeight: '500',
    fontSize: 12,
    color: '#242426',
  },
  labelText: {
    fontFamily: 'Montserrat',
    fontWeight: '500',
    fontSize: 10,
    color: '#545456',
  },
  rowButton: {
    width: '88%',
    marginTop: 24,
    borderWidth: 0.5,
    borderColor: '#1C1C1E',
    borderRadius: 4,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  rowTitle: {
    fontFamily: 'Montserrat',
    fontWeight: '500',
    fontSize: 12,
    color: '#242426',
  },
  rowSubtitle: {
    fontFamily: 'Montserrat',
    fontWeight: '500',
    fontSize: 10,
    color: '#545456',
  },
  closeAccount: {
    width: '88%',
    marginTop: 24,
    alignItems: 'flex-start',
  },
  closeTitle: {
    fontFamily: 'Montserrat',
    fontWeight: '500',
    fontSize: 12,
    color: '#D70015',
  },
  closeSubtitle: {
    fontFamily: 'Montserrat',
    fontWeight: '500',
    fontSize: 10,
    color: '#545456',
  },
});
