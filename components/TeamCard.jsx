import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
//import { FavouriteContext } from "./FavouriteContext";


export default function TeamCard({ team, onDistance }) {

  //const {favouriteTeams,toggleFavourite} = useContext(FavouriteContext);


  //const isFavourite= favouriteTeams.includes(team.id);
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{team.name}</Text>
     {/* Convert estimated value to millions for better readability */}
      <Text style={styles.meta}>
        Value: ${Math.round(team.estimated_value_numeric / 1000000)}M
      </Text>

      <Text style={styles.meta}>
        League Titles: {team.number_of_league_titles_won}
      </Text>

     {/* Trigger distance calculation in parent component */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => onDistance(team)}
      >
        <Text style={styles.buttonText}>Distance to Stadium</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#aca7a79a",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6
  },
  meta: {
    color: "#fff",
    marginBottom: 4
  },
  button: {
    marginTop: 10,
    backgroundColor: "#000",
    padding: 10,
    borderRadius: 8,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600"
  }
});



