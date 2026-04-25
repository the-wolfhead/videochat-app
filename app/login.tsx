import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState, useEffect } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { useAuthStore } from '../src/store/useAuthStore';

export default function LoginScreen() {
  const { login, biometricEnabled, userEmail, userPassword, restoreSession } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});

  const [isSupported, setIsSupported] = useState(false);

  // Check biometric support and restore auth session
  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsSupported(compatible);
      await restoreSession();
      setReady(true);
    })();
  }, []);

  // Try automatic biometric login after session restore
  useEffect(() => {
    if (!ready) return;
    if (biometricEnabled && userEmail && userPassword) {
      handleBiometricLogin();
    }
  }, [ready, biometricEnabled, userEmail, userPassword]);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) newErrors.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email.';
    if (!password) newErrors.password = 'Password is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;
    try {
      setLoading(true);
      await login(email.trim(), password);
    } catch (err: any) {
      setErrors({ general: err.response?.data?.error || 'Something went wrong. Try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    if (!isSupported) {
      Alert.alert('Not Supported', 'Your device does not support biometric authentication.');
      return;
    }

    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!enrolled) {
      Alert.alert('Unavailable', 'No biometrics found. Please set up Face ID or Fingerprint.');
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Login with biometrics',
      fallbackLabel: 'Use passcode',
    });

    if (result.success) {
      if (!userEmail || !userPassword) {
        Alert.alert('Missing Credentials', 'Please log in once manually before using biometrics.');
        return;
      }
      try {
        setLoading(true);
        await login(userEmail.trim(), userPassword);
      } catch (err) {
        Alert.alert('Login Failed', 'Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      console.log('Biometric auth failed or cancelled.');
    }
  };

  // Don’t render form until store is restored
  if (!ready) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Welcome Back 👋</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Email"
          style={[styles.input, errors.email && styles.inputError]}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        <View style={[styles.passwordContainer, errors.password && styles.inputError]}>
          <TextInput
            placeholder="Password"
            style={styles.passwordInput}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors({ ...errors, password: undefined });
            }}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Feather name={showPassword ? 'eye-off' : 'eye'} size={22} color="#666" />
          </TouchableOpacity>
        </View>

        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
        {errors.general && <Text style={[styles.errorText, { textAlign: 'center' }]}>{errors.general}</Text>}

        <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Login</Text>}
        </TouchableOpacity>

        {/* Manual biometric login button */}
        {isSupported && biometricEnabled && (
          <TouchableOpacity style={styles.biometricButton} onPress={handleBiometricLogin}>
            <Feather name="fingerprint" size={22} color="#0040DD" />
            <Text style={styles.biometricText}>Login with Biometrics</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={() => router.push('/signup')}>
          <Text style={styles.signupText}>
            Don’t have an account? <Text style={styles.signupLink}>Sign up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 25,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 40,
    color: '#222',
  },
  form: {
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  passwordContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
  },
  inputError: {
    borderColor: '#e63946',
  },
  errorText: {
    color: '#e63946',
    fontSize: 13,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    marginTop: 16,
  },
  biometricText: {
    fontSize: 15,
    color: '#0040DD',
    fontWeight: '500',
  },
  signupText: {
    textAlign: 'center',
    color: '#555',
    marginTop: 20,
  },
  signupLink: {
    color: '#007bff',
    fontWeight: '600',
  },
});
