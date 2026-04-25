import Slider from "@react-native-community/slider";
import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';

const API_URL = "http://192.168.1.123:5000/search";

export default function SearchScreen() {
  const layout = useWindowDimensions();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [results, setResults] = useState({
    doctors: [],
    hospitals: [],
    labs: [],
    pharmacies: [],
  });
  const [loading, setLoading] = useState(false);

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: "doctors", title: "Doctors" },
    { key: "hospitals", title: "Hospitals" },
    { key: "labs", title: "Labs" },
    { key: "pharmacies", title: "Pharmacies" },
  ]);

  const [selectedSpecialty, setSelectedSpecialty] = useState(null);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [selectedRating, setSelectedRating] = useState(null);

  // Load all results on mount
  useEffect(() => {
  handleSearch();
  loadFavorites();
}, []);


  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}`, {
  params: {
    q: query,
    specialty: selectedSpecialty,
    available: availableOnly ? true : undefined,
    rating: selectedRating,
    maxPrice,   // 👈 ADDED
  },
});

      setResults(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = async () => {
  try {
    const res = await axios.get("http://192.168.1.123:5000/favorites");
    setFavorites(res.data);
  } catch (err) {
    console.log(err);
  }
};


  const renderDoctor = ({ item }) => (
  <TouchableOpacity style={styles.card} onPress={() => router.push(`/doctor/${item.id}`)}>
    <Image source={{ uri: item.avatar }} style={styles.avatar} />

    <View style={styles.cardInfo}>
      <Text style={styles.name}>{item.name}</Text>

      <View style={styles.row}>
        <Text style={styles.specialty}>{item.specialty.join(", ")}</Text>
        <Text style={styles.hospital}> · {item.hospital}</Text>
      </View>

      <Text style={styles.available}>
        {item.available ? "Available Now" : "Not Available"}
      </Text>

      {/* 👉 PRICE ADDED HERE */}
      <Text style={styles.price}>₦{item.price}</Text>
    </View>
  </TouchableOpacity>
);


  const makeChips = (list, selected, setValue) => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
      {list.map((val) => (
        <TouchableOpacity
          key={val}
          onPress={() => setValue(val === selected ? null : val)}
          style={[styles.chip, selected === val && styles.chipSelected]}
        >
          <Text style={[styles.chipText, selected === val && styles.chipTextSelected]}>
            {val}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const specialties = Array.from(
    new Set(results.doctors.flatMap((d) => d.specialty))
  );

  const renderScene = SceneMap({
    doctors: () => (
      <>
        {makeChips(specialties, selectedSpecialty, setSelectedSpecialty)}
        {makeChips(["4+", "3+"], selectedRating, setSelectedRating)}
        <TouchableOpacity
          style={[styles.chip, availableOnly && styles.chipSelected]}
          onPress={() => setAvailableOnly(!availableOnly)}
        >
          <Text style={[styles.chipText, availableOnly && styles.chipTextSelected]}>
            Available Now
          </Text>
        </TouchableOpacity>
        <View style={{ paddingHorizontal: 16, marginTop: 10 }}>
  <Text style={{ fontFamily: "Montserrat", fontSize: 14, marginBottom: 8 }}>
    Price: Up to ₦{maxPrice}
  </Text>

  <Slider
    minimumValue={0}
    maximumValue={20000}
    step={500}
    value={maxPrice}
    onValueChange={(value) => setMaxPrice(value)}
    onSlidingComplete={handleSearch}
  />
</View>

{favorites.length > 0 && (
  <View style={{ marginTop: 12 }}>
    <Text style={{ marginLeft: 12, marginBottom: 8, fontWeight: "600", color: "#1C1C1E" }}>
      Your Favorites
    </Text>

    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingHorizontal: 12 }}>
      {favorites.map((doc) => (
        <TouchableOpacity
          key={doc.id}
          onPress={() => router.push(`/doctor/${doc.id}`)}
          style={{
            width: 72,
            marginRight: 12,
            alignItems: "center"
          }}
        >
          <Image
            source={{ uri: doc.avatar }}
            style={{ width: 72, height: 72, borderRadius: 16, backgroundColor: "#eee" }}
          />
          <Text
            style={{
              marginTop: 6,
              fontSize: 12,
              fontWeight: "500",
              color: "#1C1C1E",
              textAlign: "center"
            }}
            numberOfLines={1}
          >
            {doc.name.split(" ")[0]}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
)}

        <FlatList
          data={results.doctors}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderDoctor}
          ListEmptyComponent={!loading && <Text style={styles.empty}>No doctors found</Text>}
        />
      </>
    ),
    hospitals: () => <Text style={styles.empty}>Hospitals UI To Style Next</Text>,
    labs: () => <Text style={styles.empty}>Labs UI To Style Next</Text>,
    pharmacies: () => <Text style={styles.empty}>Pharmacies UI To Style Next</Text>,
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search…"
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={handleSearch}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#0031AA" style={{ marginTop: 20 }} />
      ) : (
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          renderTabBar={(props) => (
            <TabBar
              {...props}
              indicatorStyle={{ backgroundColor: "#0031AA" }}
              style={{ backgroundColor: "#fff" }}
              labelStyle={{ color: "#0031AA", fontWeight: "600" }}
              scrollEnabled
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  search: {
    backgroundColor: "#F1F1F1",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    margin: 12,
  },

  chipRow: { flexDirection: "row", paddingHorizontal: 12, marginTop: 8 },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#eee",
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: "#0031AA",
  },
  chipText: { color: "#333", fontSize: 14 },
  chipTextSelected: { color: "#fff" },

  card: {
    flexDirection: "row",
    backgroundColor: "#FCFCFC",
    borderRadius: 8,
    padding: 20,
    marginVertical: 6,
    marginHorizontal: 12,
  },
  price: {
  marginTop: 6,
  fontSize: 14,
  fontWeight: "600",
  color: "#1C1C1E",
},
  avatar: { width: 48, height: 48, borderRadius: 12 },
  cardInfo: { marginLeft: 12, flex: 1 },
  name: { fontSize: 14, fontWeight: "600", color: "#1C1C1E" },
  row: { flexDirection: "row", marginTop: 4 },
  specialty: { color: "#0040DD", fontSize: 12, fontWeight: "500" },
  hospital: { color: "#AEAEB2", fontSize: 12 },
  available: { marginTop: 6, color: "#248A3D", fontSize: 12, fontWeight: "500" },

  empty: { textAlign: "center", marginTop: 20, color: "#999" },
});
