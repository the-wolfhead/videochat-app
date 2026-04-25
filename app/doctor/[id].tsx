import axios from "axios";
import * as DocumentPicker from "expo-document-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useAuthStore } from "../../src/store/useAuthStore";

type Doctor = {
  id: number;
  name: string;
  specialty: string | string[];
  hospital?: string;
  avatar?: string | null;
  bio?: string;
  price?: number;
  rating?: number;
  available?: boolean;
  workDays?: string[];
  workHours?: { start: string; end: string }[];
  slots?: { label: string; available: boolean }[];
};

const API_URL = "http://192.168.1.123:5000"; // your backend

export default function DoctorProfileScreen() {
  const { id } = useLocalSearchParams() as { id?: string }; // ✅ FIXED
  const router = useRouter();
  const { user } = useAuthStore();

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);


  // About read more
  const [readMore, setReadMore] = useState(false);

  // Scheduling UI
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [reason, setReason] = useState("");


  // Timeslots — default sample if backend doesn't provide
  const morningSlots = useMemo(
    () => ["8:00 am", "9:00 am", "10:00 am", "11:00 am"],
    []
  );
  const afternoonSlots = useMemo(
    () => ["12:00 pm", "2:00 pm", "3:00 pm", "4:00 pm"],
    []
  );
  const eveningSlots = useMemo(() => ["5:00 pm", "5:30 pm", "6:00 pm"], []);

  const specialtySuggestions: Record<string, string> = {
  "Cardiologist": "e.g. Chest pain, irregular heartbeat, high blood pressure review...",
  "Dermatologist": "e.g. Persistent rash, acne treatment, skin discoloration...",
  "General Practitioner": "e.g. Fever for 3 days, headache, general check-up...",
  "Pediatrician": "e.g. Child fever, rashes, nutrition concern...",
  "Psychiatrist": "e.g. Anxiety symptoms, insomnia, stress management...",
  "Physiotherapist": "e.g. Back pain, joint stiffness, muscle injury rehab...",
};


  // Attachments
  const [attachedFiles, setAttachedFiles] = useState<
    { name: string; uri: string; mimeType?: string }[]
  >([]);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    loadDoctor();
  }, [id]);

  const loadDoctor = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/doctors/${id}`);
      // Expect doctor object
      setDoctor(res.data.doctor ?? res.data);
    } catch (err) {
      console.error("Failed to fetch doctor:", err);
      Alert.alert("Error", "Could not load doctor profile.");
    } finally {
      setLoading(false);
    }
  };

  const onPickFile = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        type: "*/*",
      });
      if (res.type === "success") {
        setAttachedFiles((p) => [...p, { name: res.name, uri: res.uri }]);
      }
    } catch (err) {
      console.error("Document pick error:", err);
      Alert.alert("Error", "Could not pick file.");
    }
  };

  const onRemoveFile = (idx: number) => {
    setAttachedFiles((p) => p.filter((_, i) => i !== idx));
  };

  const handleConfirmBooking = () => {
  if (!doctor) return;

  if (!selectedDay || !selectedSlot) {
    Alert.alert("Select time", "Please choose a day and a time slot.");
    return;
  }

  // Create ISO date/time for booking preview page
  const appointmentDateISO = chooseDateForSlot(selectedDay, selectedSlot);

  router.push({
    pathname: "/booking/confirm",
    params: {
      doctorId: doctor.id.toString(),
      doctorName: doctor.name,
      specialty: specialtyText,
      dateISO: appointmentDateISO,
      day: selectedDay,
      time: selectedSlot,
      reason: reason.trim(),
      fee: (doctor.price ?? 2000).toString(),
      files: JSON.stringify(attachedFiles),
    }
  });
};


  // Very small helper to choose a date (naive): next date that matches chosen day label
  const chooseDateForSlot = (dayLabel: string, slotLabel: string) => {
    // dayLabel like "Mon", "Tue" or full "Monday"
    // We'll convert to next occurrence of that weekday and attach the time
    // For simplicity we return ISO datetime string of today + offset
    const dayMap: Record<string, number> = {
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
      Sun: 0,
      Monday: 1,
      Tuesday: 2,
      Wednesday: 3,
      Thursday: 4,
      Friday: 5,
      Saturday: 6,
      Sunday: 0,
    };

    const target = dayMap[dayLabel] ?? new Date().getDay();
    const now = new Date();
    const today = now.getDay();
    let diff = target - today;
    if (diff < 0) diff += 7;
    const chosen = new Date(now);
    chosen.setDate(now.getDate() + diff);

    // parse slotLabel time (like "9:00 am")
    const timeMatch = slotLabel.match(/(\d{1,2}):?(\d{0,2})\s*(am|pm)/i);
    if (timeMatch) {
      let hour = parseInt(timeMatch[1], 10);
      const minute = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;
      const ampm = timeMatch[3].toLowerCase();
      if (ampm === "pm" && hour !== 12) hour += 12;
      if (ampm === "am" && hour === 12) hour = 0;
      chosen.setHours(hour, minute, 0, 0);
    }
    return chosen.toISOString();
  };

  // UI helpers
  const doctorAvatar = doctor?.avatar
    ? { uri: doctor.avatar }
    : require("../../assets/avatar.png"); // place a default avatar under assets

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0031AA" />
      </View>
    );
  }

  if (!doctor) {
    return (
      <View style={[styles.center, { padding: 20 }]}>
        <Text style={{ textAlign: "center" }}>Doctor not found.</Text>
      </View>
    );
  }

  // normalize specialty into string
  const specialtyText =
    typeof doctor.specialty === "string"
      ? doctor.specialty
      : Array.isArray(doctor.specialty)
      ? doctor.specialty.join(", ")
      : "";

  const workDays = doctor.workDays ?? ["Mon", "Tue", "Wed", "Thu", "Fri"];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Top profile */}
      <View style={styles.profileFrame}>
        <View style={styles.profileRow}>
          <Image source={doctorAvatar} style={styles.profileAvatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{doctor.name}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.specialty}>{specialtyText}</Text>
              {doctor.hospital ? <Text style={styles.hospital}> · {doctor.hospital}</Text> : null}
            </View>

            <Text style={styles.available}>
              {doctor.available ? "Available Now" : "Not Available"}
            </Text>
          </View>
        </View>

        {/* Work days & Hours */}
        <View style={styles.smallRow}>
          <View style={styles.iconLeft}>
            <Text style={styles.iconLabel}>Work Days:</Text>
          </View>
          <View style={styles.workDaysRow}>
            {workDays.map((d) => (
              <TouchableOpacity
                key={d}
                style={[styles.dayBox, selectedDay === d && styles.dayBoxSelected]}
                onPress={() => {
                  setSelectedDay((p) => (p === d ? null : d));
                  setSelectedSlot(null);
                }}
              >
                <Text style={[styles.dayText, selectedDay === d && styles.dayTextSelected]}>
                  {d}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.smallRow}>
          <View style={styles.iconLeft}>
            <Text style={styles.iconLabel}>Work Hours:</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.workHoursText}>
              {/* show first workHours if provided, otherwise example */}
              {doctor.workHours && doctor.workHours.length > 0
                ? `${doctor.workHours[0].start} - ${doctor.workHours[0].end}`
                : "9:00 am - 5:00 pm"}
            </Text>
          </View>
        </View>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Doctor</Text>

        <Text style={styles.aboutText} numberOfLines={readMore ? undefined : 3}>
          {doctor.bio ||
            "No biography available. The doctor hasn't provided a biography yet. Please book a consultation or contact the clinic for more information."}
        </Text>

        <TouchableOpacity onPress={() => setReadMore((p) => !p)}>
          <Text style={styles.readMore}>{readMore ? "Show less" : "Read more"}</Text>
        </TouchableOpacity>
      </View>

      {/* Fee / Video call */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Consultation</Text>

        <View style={styles.feeRow}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text style={styles.feeLabel}>Fee:</Text>
            <Text style={styles.feeAmount}>
              ₦{(doctor.price ?? 2000).toLocaleString()} <Text style={styles.perHr}>/ per hour</Text>
            </Text>
          </View>

          <TouchableOpacity
            style={styles.videoButton}
            onPress={() => {
              // quick-start video call (instant) — you probably want to book then join
              Alert.alert(
                "Start Call",
                "Do you want to start an instant telehealth session now? This will attempt to create a session and open the call screen.",
                [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Start",
                    onPress: async () => {
                      // create appointment with immediate date
                      try {
                        setBookingLoading(true);
                        const payload = {
                          patientId: user?.id,
                          doctorId: doctor.id,
                          date: new Date().toISOString(),
                        };
                        const res = await axios.post(`${API_URL}/appointments/create`, payload);
                        const appointment = res.data.appointment ?? res.data;
                        router.push({ pathname: "/call", params: { appointmentId: String(appointment.id) } });
                      } catch (err) {
                        console.error(err);
                        Alert.alert("Error", "Could not start call.");
                      } finally {
                        setBookingLoading(false);
                      }
                    },
                  },
                ]
              );
            }}
          >
            <Text style={styles.videoButtonText}>Video Call</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Schedule selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Consultation Schedule</Text>

        <View style={styles.slotGroup}>
          <Text style={styles.slotGroupTitle}>Morning</Text>
          <View style={styles.slotRow}>
            {morningSlots.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setSelectedSlot((p) => (p === s ? null : s))}
                style={[styles.slot, selectedSlot === s && styles.slotSelected]}
              >
                <Text style={[styles.slotText, selectedSlot === s && styles.slotTextSelected]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.slotGroup}>
          <Text style={styles.slotGroupTitle}>Afternoon</Text>
          <View style={styles.slotRow}>
            {afternoonSlots.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setSelectedSlot((p) => (p === s ? null : s))}
                style={[styles.slot, selectedSlot === s && styles.slotSelected]}
              >
                <Text style={[styles.slotText, selectedSlot === s && styles.slotTextSelected]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.slotGroup}>
          <Text style={styles.slotGroupTitle}>Evening</Text>
          <View style={styles.slotRow}>
            {eveningSlots.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setSelectedSlot((p) => (p === s ? null : s))}
                style={[styles.slot, selectedSlot === s && styles.slotSelected]}
              >
                <Text style={[styles.slotText, selectedSlot === s && styles.slotTextSelected]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Reason for Consultation */}
<View style={styles.section}>
  <Text style={styles.sectionTitle}>Reason for Consultation</Text>
  <Text style={styles.small}>
    Tell the doctor what you’d like to discuss during the call.
  </Text>

  <View style={{ marginTop: 12 }}>
    <TextInput
  placeholder={
    specialtySuggestions[doctor.specialty[0]] ||
    "Describe your symptoms or reason for appointment..."
  }
  placeholderTextColor="#8E8E93"
  style={styles.reasonInput}
  value={reason}
  multiline
  onChangeText={setReason}
/>

  </View>
</View>


      {/* Upload test results */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upload test results</Text>
        <Text style={styles.small}>Share documents like test results from labs with your doctor</Text>

        <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>
          <TouchableOpacity style={styles.fileButton} onPress={onPickFile}>
            <Text style={styles.fileButtonText}>Attach file</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.fileButton, { backgroundColor: "#EBEBF0" }]}
            onPress={() => Alert.alert("Not implemented", "Download template / more...")}
          >
            <Text style={styles.fileButtonText}>Upload</Text>
          </TouchableOpacity>
        </View>

        {/* list of attachments */}
        {attachedFiles.length > 0 && (
          <View style={{ marginTop: 12 }}>
            {attachedFiles.map((f, i) => (
              <View key={i} style={styles.fileRow}>
                <Text style={styles.fileName}>{f.name}</Text>
                <TouchableOpacity onPress={() => onRemoveFile(i)}>
                  <Text style={styles.removeFile}>Remove</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Primary booking button */}
      <View style={{ marginVertical: 20, paddingHorizontal: 16 }}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleConfirmBooking}
          disabled={bookingLoading}
        >
          {bookingLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryButtonText}>Confirm & Book Telehealth</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={{ height: 48 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 36,
    backgroundColor: "#FBFBFD",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

  profileFrame: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  profileAvatar: { width: 72, height: 72, borderRadius: 12, backgroundColor: "#E6E6E6" },
  profileInfo: { marginLeft: 8, flex: 1 },
  name: { fontSize: 16, fontWeight: "600", color: "#1C1C1E" },
  metaRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  specialty: { color: "#0040DD", fontSize: 12, fontWeight: "500" },
  hospital: { color: "#AEAEB2", fontSize: 12, marginLeft: 4 },
  available: { marginTop: 6, color: "#248A3D", fontSize: 12, fontWeight: "500" },

  smallRow: { flexDirection: "row", alignItems: "center", marginTop: 12 },
  iconLeft: { width: 92 },
  iconLabel: { fontSize: 12, fontWeight: "500", color: "#242426" },
  workDaysRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, flex: 1 },

  dayBox: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: "#F2F2F7",
    marginRight: 8,
    minWidth: 40,
    alignItems: "center",
  },
  dayBoxSelected: { backgroundColor: "#0040DD" },
  dayText: { fontSize: 12, color: "#7C7C80", fontWeight: "500" },
  dayTextSelected: { color: "#fff" },

  workHoursText: { fontSize: 12, color: "#242426", fontWeight: "500" },

  section: {
    marginTop: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 12,
  },
  sectionTitle: { fontSize: 12, fontWeight: "600", color: "#1C1C1E", marginBottom: 8 },
  aboutText: { fontSize: 12, lineHeight: 20, color: "#242426" },
  readMore: { marginTop: 8, color: "#0040DD", fontWeight: "500" },

  feeRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  feeLabel: { fontWeight: "600", fontSize: 12, color: "#1C1C1E" },
  feeAmount: { fontWeight: "600", fontSize: 12, color: "#1C1C1E" },
  perHr: { fontWeight: "400", color: "#545456", fontSize: 12 },
  videoButton: {
    backgroundColor: "#0040DD",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  videoButtonText: { color: "#fff", fontWeight: "600" },

  slotGroup: { marginTop: 12 },
  slotGroupTitle: { fontWeight: "500", fontSize: 12, color: "#1C1C1E", marginBottom: 8 },
  slotRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  slot: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: "#F2F2F7",
    marginRight: 8,
    marginBottom: 8,
  },
  slotSelected: { backgroundColor: "#0040DD" },
  slotText: { color: "#363638", fontWeight: "600", fontSize: 12 },
  slotTextSelected: { color: "#fff" },

  small: { fontSize: 10, color: "#363638", marginTop: 4 },

  fileButton: {
    backgroundColor: "#EBEBF0",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  fileButtonText: { color: "#1C1C1E", fontWeight: "500" },

  fileRow: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  fileName: { fontSize: 12, color: "#070C18", fontWeight: "500" },
  removeFile: { color: "#0040DD", fontSize: 12 },

  primaryButton: {
    backgroundColor: "#0040DD",
    height: 46,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  reasonInput: {
  backgroundColor: "#F2F2F7",
  borderRadius: 8,
  padding: 12,
  fontSize: 14,
  color: "#1C1C1E",
  minHeight: 80,
  textAlignVertical: "top",
},

  primaryButtonText: { color: "#fff", fontWeight: "600" },
});
