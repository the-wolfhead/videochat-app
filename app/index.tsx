import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen() {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter(); 

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome {user?.name || 'Guest'}</Text>
      <Button title="Join Video Call" onPress={() => router.push('/video/test-room')} />
      <Button title="Logout" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 20, marginBottom: 20 },
});
