import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useAuthStore } from '../../src/store/useAuthStore';

export default function ProfileScreen() {
  const { user, loading, restoreSession, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

    const [pushNotificationsEnabled, setPushNotificationsEnabled] = useState(true);

  useEffect(() => {
    restoreSession();
  }, []);

  const togglePushNotifications = (value: boolean) => {
    setPushNotificationsEnabled(value);
    // TODO: persist preference to backend or local storage if required
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0040DD" />
        <Text style={{ color: '#666', marginTop: 8 }}>Loading user...</Text>
      </View>
    );
  }

  const displayName = user?.name || 'User';
  const displayAvatar = user?.avatar
    ? { uri: user.avatar }
    : require('../../assets/avatar.png');

  // navigation handlers (replace with your actual routes)
  const goToMedicalProfile = () => router.push('/MedicalProfileScreen');
  const goToSubAccounts = () => router.push('/sub-accounts');
  const goToLoginSecurity = () => router.push('/LoginSecurityScreen');
  const goToContactUs = () => router.push('/contact');
  const goToSupport = () => router.push('/support');

 


  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.profileRow}>
            <View style={styles.avatarWrapper}>
              <Image source={displayAvatar} style={styles.avatar} />
            </View>

            <View style={styles.profileText}>
              <Text style={styles.userName}>{displayName}</Text>
              <Text style={styles.userSubtitle}>Account</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.chevronBtn}
            onPress={() => router.push('/ProfileScreen')}
          >
            <Feather name="chevron-right" size={20} color="#242426" />
          </TouchableOpacity>
        </View>

        {/* Main card */}
        <View style={styles.card}>
          {/* Medical Profile */}
          <TouchableOpacity style={styles.row} onPress={goToMedicalProfile}>
            <View style={styles.rowLeft}>
              <View style={styles.iconBox}>
                <MaterialIcons name="folder-open" size={20} color="#0040DD" />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Medical Profile</Text>
                <Text style={styles.rowSubtitle}>Manage your medical data</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={18} color="#242426" />
          </TouchableOpacity>

          {/* Sub-accounts */}
          <TouchableOpacity style={styles.row} onPress={goToSubAccounts}>
            <View style={styles.rowLeft}>
              <View style={styles.iconBox}>
                <MaterialIcons name="supervisor-account" size={20} color="#0040DD" />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Sub-accounts</Text>
                <Text style={styles.rowSubtitle}>
                  Set up an account for your child or dependent
                </Text>
              </View>
            </View>
            <Feather name="chevron-right" size={18} color="#242426" />
          </TouchableOpacity>

          {/* Login & Security */}
          <TouchableOpacity style={styles.row} onPress={goToLoginSecurity}>
            <View style={styles.rowLeft}>
              <View style={styles.iconBox}>
                <Ionicons name="lock-closed" size={20} color="#0040DD" />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Login & Security</Text>
                <Text style={styles.rowSubtitle}>Password, 2FA & devices</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={18} color="#242426" />
          </TouchableOpacity>

          {/* Notifications toggle */}
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={styles.iconBox}>
                <MaterialIcons
                  name="notifications-active"
                  size={20}
                  color="#0040DD"
                />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Push Notifications</Text>
                <Text style={styles.rowSubtitle}>Receive appointment updates</Text>
              </View>
            </View>
            <Switch
              value={pushNotificationsEnabled}
              onValueChange={togglePushNotifications}
              trackColor={{ false: '#D8D8DC', true: '#EBEBF0' }}
              thumbColor={pushNotificationsEnabled ? '#0040DD' : '#fff'}
            />
          </View>

          {/* Contact us */}
          <TouchableOpacity style={styles.row} onPress={goToContactUs}>
            <View style={styles.rowLeft}>
              <View style={styles.iconBox}>
                <MaterialIcons name="headset-mic" size={20} color="#0040DD" />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Contact Us</Text>
                <Text style={styles.rowSubtitle}>Support, feedback and help</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={18} color="#242426" />
          </TouchableOpacity>

          {/* Contact Support button */}
          <TouchableOpacity style={styles.primaryButton} onPress={handleLogout}>
            <View style={styles.btnContent}>
              <Ionicons
                name="arrow-up-right-circle"
                size={20}
                color="#0040DD"
                style={styles.btnIcon}
              />
              <Text style={styles.btnLabel}>Logout</Text>
            </View>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FBFBFD' },
  container: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 48,
    paddingHorizontal: 24,
  },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  headerRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileRow: { flexDirection: 'row', alignItems: 'center' },
  avatarWrapper: {
    width: 64,
    height: 64,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
  },
  avatar: { width: 64, height: 64, borderRadius: 12 },
  profileText: { marginLeft: 12 },
  userName: { fontSize: 16, fontWeight: '600', color: '#242426' },
  userSubtitle: { fontSize: 12, color: '#666' },
  chevronBtn: { padding: 8 },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
    elevation: 2,
  },
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderBottomColor: '#F1F1F1',
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#E3F1FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  rowText: { flexShrink: 1 },
  rowTitle: { fontSize: 13, fontWeight: '500', color: '#242426' },
  rowSubtitle: { fontSize: 11, color: '#545456', marginTop: 2 },

  primaryButton: {
    marginTop: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#0040DD',
    paddingVertical: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  btnContent: { flexDirection: 'row', alignItems: 'center' },
  btnIcon: { marginRight: 8 },
  btnLabel: { color: '#0040DD', fontWeight: '500', fontSize: 13 },
});
