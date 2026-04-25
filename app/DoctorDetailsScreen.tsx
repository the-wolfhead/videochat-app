import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const API_URL = 'http://192.168.1.123:5000';

export default function DoctorDetailsScreen({ route }) {
  const { doctor } = route.params;
  const [patientName, setPatientName] = useState('');
  const [appointmentDate, setAppointmentDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(null);

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) setAppointmentDate(selectedDate);
  };

  const bookAppointment = async () => {
    if (!patientName || !selectedTime) {
      Alert.alert('Missing info', 'Please enter your name and select a time.');
      return;
    }

    const dateString = appointmentDate.toISOString().split('T')[0]; // YYYY-MM-DD
    const appointmentDateTime = `${dateString} ${selectedTime}`;

    try {
      const res = await fetch(`${API_URL}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: doctor.id,
          patientName,
          date: appointmentDateTime,
        }),
      });

      if (res.ok) {
        Alert.alert('Success', 'Appointment booked successfully!');
        setPatientName('');
        setSelectedTime(null);
      } else {
        Alert.alert('Error', 'Failed to book appointment.');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Something went wrong.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{doctor.name}</Text>
      <Text style={styles.specialty}>{doctor.specialty}</Text>
      <Text style={styles.hospital}>{doctor.hospital}</Text>
      <Text style={styles.bio}>{doctor.bio || 'No bio available.'}</Text>

      <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerButton}>
        <Text style={styles.dateText}>
          {appointmentDate.toDateString()}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={appointmentDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={onChangeDate}
        />
      )}

      <Text style={styles.sectionTitle}>Available Time Slots</Text>
      <View style={styles.timesContainer}>
        {(doctor.availableHours || []).map((time) => (
          <TouchableOpacity
            key={time}
            onPress={() => setSelectedTime(time)}
            style={[
              styles.timeSlot,
              selectedTime === time && styles.timeSlotSelected
            ]}
          >
            <Text style={[
              styles.timeSlotText,
              selectedTime === time && styles.timeSlotTextSelected
            ]}>
              {time}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Your Name"
        value={patientName}
        onChangeText={setPatientName}
      />

      <TouchableOpacity style={styles.button} onPress={bookAppointment}>
        <Text style={styles.buttonText}>Book Appointment</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  name: { fontSize: 22, fontWeight: '700', color: '#1C1C1E' },
  specialty: { fontSize: 16, color: '#0040DD', marginTop: 4 },
  hospital: { fontSize: 14, color: '#AEAEB2', marginTop: 2 },
  bio: { fontSize: 14, color: '#333', marginTop: 10 },

  datePickerButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 12,
    marginTop: 20,
  },
  dateText: { fontSize: 14, color: '#1C1C1E' },

  sectionTitle: { fontSize: 14, fontWeight: '600', marginTop: 20, marginBottom: 8 },

  timesContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeSlot: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  timeSlotSelected: { backgroundColor: '#0040DD', borderColor: '#0040DD' },
  timeSlotText: { color: '#1C1C1E', fontSize: 14 },
  timeSlotTextSelected: { color: '#fff' },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 10,
    marginTop: 20,
    fontSize: 14,
  },

  button: {
    backgroundColor: '#0040DD',
    borderRadius: 12,
    padding: 14,
    marginTop: 24,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
