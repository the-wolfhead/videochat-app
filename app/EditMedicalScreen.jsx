import axios from 'axios';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuthStore } from '../src/store/useAuthStore';

const API_URL = 'http://192.168.1.123:5000/user/medical'; // ✅ Correct backend route

export default function EditMedicalScreen() {
  const router = useRouter();
  const { user, setUser, token } = useAuthStore(); // ✅ ensure token is stored in your store

  const [medicalHistory, setMedicalHistory] = useState(
    Array.isArray(user?.medicalHistory)
      ? user.medicalHistory.join(', ')
      : user?.medicalHistory || ''
  );
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || '');
  const [genotype, setGenotype] = useState(user?.genotype || '');
  const [allergies, setAllergies] = useState(
    Array.isArray(user?.allergies)
      ? user.allergies.join(', ')
      : user?.allergies || ''
  );
  const [smoker, setSmoker] = useState(user?.smoker ? 'Yes' : 'No');
  const [alcoholUse, setAlcoholUse] = useState(user?.alcoholUse || '');
  const [drugUse, setDrugUse] = useState(user?.drugUse ? 'Yes' : 'No');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    try {
      setSaving(true);

      const updatedData = {
        medicalHistory: medicalHistory
          ? medicalHistory.split(',').map((item) => item.trim())
          : [],
        bloodGroup,
        genotype,
        allergies: allergies
          ? allergies.split(',').map((item) => item.trim())
          : [],
        smoker: smoker.toLowerCase() === 'yes',
        alcoholUse,
        drugUse: drugUse.toLowerCase() === 'yes',
      };

      // ✅ PUT request to backend
      await axios.put(API_URL, updatedData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // ✅ Update global store immediately
      setUser({ ...user, ...updatedData });

      Alert.alert('✅ Success', 'Medical profile updated successfully!');
      router.back();
    } catch (err) {
      console.error('Update error:', err.message);
      Alert.alert('Error', 'Failed to update medical profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.headerWrapper}>
        <View style={styles.statusBar} />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Icon name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Edit Medical Profile</Text>
        </View>
      </View>

      {/* Scrollable Form */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.label}>Medical History</Text>
        <TextInput
          style={styles.input}
          placeholder="Asthma, Diabetes, High blood pressure"
          value={medicalHistory}
          onChangeText={setMedicalHistory}
        />

        <Text style={styles.label}>Blood Group</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. O+, A-, B+"
          value={bloodGroup}
          onChangeText={setBloodGroup}
        />

        <Text style={styles.label}>Genotype</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. AA, AS, SS"
          value={genotype}
          onChangeText={setGenotype}
        />

        <Text style={styles.label}>Allergies</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Dust, Penicillin, Nuts"
          value={allergies}
          onChangeText={setAllergies}
        />

        <Text style={styles.label}>Smoker</Text>
        <TextInput
          style={styles.input}
          placeholder="Yes / No"
          value={smoker}
          onChangeText={setSmoker}
        />

        <Text style={styles.label}>Alcohol Use</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Occasionally, Never"
          value={alcoholUse}
          onChangeText={setAlcoholUse}
        />

        <Text style={styles.label}>Drug Use</Text>
        <TextInput
          style={styles.input}
          placeholder="Yes / No"
          value={drugUse}
          onChangeText={setDrugUse}
        />

        <TouchableOpacity
          style={[styles.button, saving && { opacity: 0.7 }]}
          disabled={saving}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>
            {saving ? 'Saving...' : 'Save & Continue'}
          </Text>
        </TouchableOpacity>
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
    height: 64,
    backgroundColor: '#0031AA',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  headerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  scroll: {
    flex: 1,
    marginTop: 111, // header height (47 + 64)
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  label: {
    fontSize: 13,
    color: '#333',
    fontWeight: '600',
    marginTop: 18,
    marginBottom: 6,
  },
  input: {
    height: 46,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
  },
  button: {
    marginTop: 24,
    height: 46,
    borderRadius: 8,
    backgroundColor: '#0040DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
