import { useRouter } from 'expo-router';
import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as LocalAuthentication from 'expo-local-authentication';
import { useAuthStore } from '../src/store/useAuthStore'; // ✅ ensure this path is correct

export default function LoginSecurityScreen() {
  const router = useRouter();
  const { biometricEnabled, setBiometricEnabled } = useAuthStore();

  const [isSupported, setIsSupported] = useState(false);
  const [loading, setLoading] = useState(false);

  // Check if biometrics is supported on the device
  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsSupported(compatible);
    })();
  }, []);

  const handleToggleBiometrics = async (value) => {
    if (!isSupported) {
      Alert.alert('Not Supported', 'Your device does not support biometric authentication.');
      return;
    }

    if (value) {
      setLoading(true);
      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (!enrolled) {
        Alert.alert('Unavailable', 'No biometrics found. Please set up Face ID or Fingerprint in your phone settings.');
        setLoading(false);
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Enable biometric login',
        fallbackLabel: 'Use passcode',
      });

      setLoading(false);

      if (result.success) {
        setBiometricEnabled(true);
        Alert.alert('Enabled', 'Biometric authentication has been enabled.');
      } else {
        Alert.alert('Cancelled', 'Biometric authentication was not enabled.');
      }
    } else {
      setBiometricEnabled(false);
      Alert.alert('Disabled', 'Biometric authentication has been turned off.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.headerWrapper}>
        <View style={styles.statusBar} />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Icon name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Login & Security</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Password Section */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => router.push('/ChangePasswordScreen')} // ✅ navigate to ChangePassword
          >
            <View>
              <Text style={styles.title}>Password</Text>
              <Text style={styles.subtitle}>Change your account password</Text>
            </View>
            <Icon name="arrow-forward-ios" size={16} color="#242426" />
          </TouchableOpacity>

          <View style={styles.row}>
            <View>
              <Text style={styles.title}>Enable Biometrics Authentication</Text>
              <Text style={styles.subtitle}>Log in with Face ID or Fingerprint</Text>
            </View>
            <Switch
              value={biometricEnabled}
              onValueChange={handleToggleBiometrics}
              disabled={loading}
              trackColor={{ false: '#D8D8DC', true: '#0040DD' }}
              thumbColor="#fff"
            />
          </View>

          <TouchableOpacity
            style={styles.row}
            onPress={() => Alert.alert('Coming Soon', 'Sub-accounts management feature will be available soon.')}
          >
            <View>
              <Text style={styles.title}>Sub Accounts</Text>
              <Text style={styles.subtitle}>Manage linked accounts</Text>
            </View>
            <Icon name="arrow-forward-ios" size={16} color="#242426" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F5FA' },
  headerWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    elevation: 4,
  },
  statusBar: { height: 47, backgroundColor: '#0031AA' },
  header: {
    height: 68,
    backgroundColor: '#0031AA',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  backButton: { marginRight: 10 },
  headerText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  scroll: { flex: 1, marginTop: 115 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
  section: {
    backgroundColor: '#FBFBFD',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  title: { fontSize: 12, fontWeight: '500', color: '#242426' },
  subtitle: { fontSize: 10, color: '#545456', marginTop: 2 },
});
