import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const { doctorId, name, specialty, date, time, reason, fee } =
    useLocalSearchParams();

  const handleConfirm = () => {
    router.push({
      pathname: "/booking/payment",
      params: {
        doctorId,
        date,
        time,
        reason,
        fee
      }
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="chevron-left" size={28} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm Booking</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Doctor Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Doctor</Text>
          <Text style={styles.value}>{name}</Text>
          <Text style={styles.subValue}>{specialty}</Text>
        </View>

        {/* Appointment Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appointment Details</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Date:</Text>
            <Text style={styles.value}>{date}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Time:</Text>
            <Text style={styles.value}>{time}</Text>
          </View>

          <View style={styles.rowColumn}>
            <Text style={styles.label}>Reason for Consultation:</Text>
            <Text style={styles.value}>{reason}</Text>
          </View>
        </View>

        {/* Fee */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Consultation Fee</Text>
          <Text style={styles.fee}>₦{fee}</Text>
        </View>
      </ScrollView>

      {/* Confirm Button */}
      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Confirm & Proceed to Payment</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 8,
    color: "#1C1C1E"
  },

  section: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0031AA",
    marginBottom: 6
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6
  },
  rowColumn: {
    marginTop: 6
  },
  label: {
    fontSize: 14,
    color: "#6B7280"
  },
  value: {
    fontSize: 15,
    color: "#1C1C1E",
    fontWeight: "500"
  },
  subValue: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2
  },

  fee: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 4,
    color: "#1C1C1E"
  },

  button: {
    backgroundColor: "#0040DD",
    paddingVertical: 14,
    borderRadius: 8,
    marginHorizontal: 16,
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0
  },
  buttonText: {
    textAlign: "center",
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF"
  }
});
