import React from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const specialties = [
  { id: "1", title: "General Practice Clinic", image: require("../../assets/stethoscope.png") },
  { id: "2", title: "ENT", image: require("../../assets/stethoscope.png") },
  { id: "3", title: "Dentist", image: require("../../assets/stethoscope.png") },
  { id: "4", title: "Urology", image: require("../../assets/stethoscope.png") },
  { id: "5", title: "Gynaecology", image: require("../../assets/stethoscope.png") },
  { id: "6", title: "Orthopedic", image: require("../../assets/stethoscope.png") },
  { id: "7", title: "Family Medicine", image: require("../../assets/stethoscope.png") },
];

const Specialties = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Specialties</Text>
        <TouchableOpacity>
          <Text style={styles.viewMore}>View more</Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Items */}
      <FlatList
        data={specialties}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.scrollContainer}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <View style={styles.imageBox}>
              {/* Replace with your icon or specialty image */}
              <Image source={item.image} style={styles.image} />
            </View>
            <Text style={styles.label}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 358,
    height: 104.4,
    flexDirection: "column",
    gap: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: 358,
    height: 16,
  },
  title: {
    fontFamily: "Montserrat",
    fontWeight: "600",
    fontSize: 12,
    lineHeight: 16,
    color: "#1C1C1E",
  },
  viewMore: {
    fontFamily: "Montserrat",
    fontWeight: "500",
    fontSize: 10,
    lineHeight: 16,
    color: "#1C1C1E",
  },
  scrollContainer: {
    gap: 8,
  },
  card: {
    width: 72,
    height: 76.4,
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
  },
  imageBox: {
    width: 56,
    height: 56.4,
    backgroundColor: "#D9D9D9",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
  label: {
    width: 72,
    textAlign: "center",
    fontFamily: "Montserrat",
    fontWeight: "500",
    fontSize: 12,
    lineHeight: 16,
    color: "#1C1C1E",
  },
});

export default Specialties;
