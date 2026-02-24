import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  Alert
} from "react-native";
import * as Location from "expo-location";

import TeamCard from "../components/TeamCard";
import FilterBar from "../components/FilterBar";
import DistanceModal from "../components/DistanceModal";
import { calculateDistance } from "../utils/distance";

const API_URL = "https://jsonmock.hackerrank.com/api/football_teams";

// App acts as the orchestration layer:
// - Fetches and prepares data
// - Manages filtering state
// - Coordinates UI components
//
// Business logic is intentionally kept here to avoid coupling
// it with presentational components.
export default function App() {
  const [teams, setTeams] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [minValue, setMinValue] = useState("");
  const [minTitles, setMinTitles] = useState("");

  const [selectedTeam, setSelectedTeam] = useState(null);
  const [distance, setDistance] = useState(null);

  useEffect(() => {
    fetchAllTeams();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [search, minValue, minTitles, teams]);

  // Fetches all football teams across paginated API responses
  const fetchAllTeams = async () => {
    try {
      setLoading(true);
      let page = 1;
      let allTeams = [];
      let totalPages = 1;

       // Loop through all pages returned by the API
      while (page <= totalPages) {
        const res = await fetch(`${API_URL}?page=${page}`);
        const json = await res.json();
        totalPages = json.total_pages;
        allTeams = [...allTeams, ...json.data];
        page++;
      }

       // Sort teams by estimated value (highest first)
      allTeams.sort(
        (a, b) => b.estimated_value_numeric - a.estimated_value_numeric
      );

      setTeams(allTeams);
    } catch (err) {
       // Handle API or network errors
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Applies search, minimum value, and minimum titles filters
  const applyFilters = () => {
    let list = [...teams];

    // Filter by team name
    if (search) {
      list = list.filter(team =>
        team.name.toLowerCase().includes(search.toLowerCase())
      );
    }

     // Filter by minimum estimated value (in millions)
    if (minValue) {
      list = list.filter(
        team => team.estimated_value_numeric >= Number(minValue) * 1000000
      );
    }

     // Filter by minimum league titles won
    if (minTitles) {
      list = list.filter(
        team => team.number_of_league_titles_won >= Number(minTitles)
      );
    }

    setFiltered(list);
  };

  // Calculates distance between user's location and selected team's stadium
  const handleDistance = async (team) => {
     // Errors are surfaced via alerts instead of the modal
  // to keep the modal UI focused on successful results only.
  try {
    // Request permission to access device location
    const { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Location permission denied");
      return;
    }

     // Get user's current GPS location
    const userLocation = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High
    });

      // Fetch stadium coordinates using OpenStreetMap geocoding
    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        team.stadium
      )}&format=json&limit=1`,
      {
        headers: {
          "User-Agent": "football-explorer-app"
        }
      }
    );

    const geoData = await geoRes.json();

     // Handle missing stadium location
    if (!geoData || geoData.length === 0) {
      Alert.alert("Stadium location not found");
      return;
    }

    const stadiumLat = parseFloat(geoData[0].lat);
    const stadiumLon = parseFloat(geoData[0].lon);

    // Calculate distance using utility function
    const dist = calculateDistance(
      userLocation.coords.latitude,
      userLocation.coords.longitude,
      stadiumLat,
      stadiumLon
    );

    setDistance(dist.toFixed(2));
    setSelectedTeam(team);

  } catch (error) {
    console.log("Distance error:", error);
    Alert.alert("Error calculating distance");
  }
};
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

 if (error) {
  return (
    <View style={styles.center}>
      <Text>{error}</Text>
      <TouchableOpacity onPress={fetchAllTeams}>
        <Text style={{ color: "#fff", marginTop: 10 }}>Retry</Text>
      </TouchableOpacity>
    </View>
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Football Teams Explorer</Text>

      <FilterBar
        search={search}
        setSearch={setSearch}
        minValue={minValue}
        setMinValue={setMinValue}
        minTitles={minTitles}
        setMinTitles={setMinTitles}
      />

      {/* Empty state: shown when filters return no matching teams */}
      {!loading && filtered.length === 0 && (
        <Text style={styles.emptyText}>
          No teams match the selected filters...
        </Text>
      )}

      <FlatList
        data={filtered}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        renderItem={({ item }) => (
          <TeamCard team={item} onDistance={handleDistance} />
        )}
      />

      <DistanceModal
        visible={!!selectedTeam}
        team={selectedTeam}
        distance={distance}
        onClose={() => setSelectedTeam(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingHorizontal: 16
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    marginVertical: 16,
    color: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  emptyText: {
  color: "#fff",
  textAlign: "center",
  marginTop: 20,
  opacity: 0.8
}
});

