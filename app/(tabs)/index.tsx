import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Items from '../../src/components/items';
import Specialties from '../../src/components/Specialties';
import { useAuthStore } from '../../src/store/useAuthStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const API_URL = 'http://192.168.1.123:5000/search'; // ⚠️ your backend URL

const COLORS = {
  primary: '#0031AA',
  accent: '#0A84FF',
  bg: '#EBEBF0',
  cardBg: '#FFFFFF',
  muted: '#7C7C80',
  text: '#242426',
  light: '#F7F7F7',
  border: '#D9D9D9',
  cta: '#FF6B6B',
};

export default function HomeScreen() {
  const router = useRouter();
  const { user, loading: authLoading, restoreSession } = useAuthStore();

  // 🧩 Fix 1: Add loading state for fetching home data
  const [loading, setLoading] = useState(true);

  // 🧩 Fix 2: Add state for backend data
  const [data, setData] = useState({
    doctors: [],
    hospitals: [],
    labs: [],
    pharmacies: [],
  });

  useEffect(() => {
    restoreSession();
  }, []);

  // 🧩 Fix 3: Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(API_URL);
        console.log('Fetched data:', res.data);
        // 🧩 Ensure correct shape
        const responseData = res.data.data || res.data;
        setData(responseData);
      } catch (err) {
        console.error('Home fetch error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 🧩 Fix 4: Display loading properly
  if (authLoading || loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={{ color: COLORS.muted, marginTop: 8 }}>Loading data...</Text>
      </View>
    );
  }

  // 🧩 Display name & avatar
  const displayName = user?.name || 'User';
  const displayAvatar = user?.avatar
    ? { uri: user.avatar }
    : require('../../assets/avatar.png');

  // 🧩 Fix 5: Render entity helper
  const renderEntity = (title: string, data: any[], type: string) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/search')}>
          <Text style={styles.viewAll}>View all</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        horizontal
        keyExtractor={(item, index) => `${type}-${index}`}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 16, paddingVertical: 8 }}
        renderItem={({ item }) => (
  <TouchableOpacity
    onPress={() =>
      router.push({
        pathname: '/doctor/[id]',
        params: { id: item.id.toString() },
      })
    }
    style={styles.card}
  >
    <Text style={styles.cardTitle}>{item.name}</Text>
    <Text style={styles.cardSubtitle}>
      {item.specialty || item.address || type}
    </Text>
  </TouchableOpacity>
)}

        ListEmptyComponent={
          <Text style={{ paddingLeft: 16, color: COLORS.muted, marginTop: 8 }}>
            No {title.toLowerCase()} available
          </Text>
        }
      />
    </View>
  );

  // 🧩 Main UI
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 24 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.greeting}>Good afternoon,</Text>
          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.sub}>How can we help you today?</Text>
        </View>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: '/(tabs)/more',
              params: { name: displayName, avatar: displayAvatar },
            })
          }
        >
          <Image source={displayAvatar} style={styles.avatar} />
        </TouchableOpacity>
      </View>

      {/* Banner */}
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.bannerWrap}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        <TouchableOpacity activeOpacity={0.9} style={styles.bannerCard}>
          <Image
            source={require('../../assets/banner-1.jpg')}
            style={styles.bannerImage}
          />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>Free health checkup</Text>
            <Text style={styles.bannerSubtitle}>
              Book an appointment with a vetted physician nearby
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.9} style={styles.bannerCard}>
          <Image
            source={require('../../assets/banner-2.jpg')}
            style={styles.bannerImage}
          />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>Laboratory at home</Text>
            <Text style={styles.bannerSubtitle}>
              Schedule sample collection at your convenience
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Actions & Specialties */}
      <Items />
      <Specialties />

      {/* Dynamic lists */}
      {renderEntity('Doctors', data.doctors, 'doctors')}
      {renderEntity('Hospitals', data.hospitals, 'hospitals')}
      {renderEntity('Labs', data.labs, 'labs')}
      {renderEntity('Pharmacies', data.pharmacies, 'pharmacies')}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 8,
  },
  greeting: { fontSize: 13, color: COLORS.muted },
  name: { fontSize: 20, fontWeight: '700', color: COLORS.text, marginTop: 4 },
  sub: { fontSize: 13, color: '#666', marginTop: 4 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginLeft: 12,
    backgroundColor: COLORS.light,
  },
  bannerWrap: { marginTop: 10, height: 150 },
  bannerCard: {
    width: SCREEN_WIDTH - 32,
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 16,
    backgroundColor: COLORS.cardBg,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    resizeMode: 'cover',
  },
  bannerOverlay: { position: 'absolute', left: 16, bottom: 16, right: 16 },
  bannerTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  bannerSubtitle: { color: '#fff', fontSize: 12, marginTop: 6 },
  section: { marginTop: 16 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  viewAll: { color: COLORS.accent, marginRight: 16 },
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 10,
    padding: 12,
    marginRight: 12,
    width: 160,
    elevation: 2,
  },
  cardTitle: { fontWeight: '600', fontSize: 14, color: COLORS.text },
  cardSubtitle: { color: COLORS.muted, fontSize: 12, marginTop: 4 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
