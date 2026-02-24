import React from "react";
import { View, TextInput, StyleSheet } from "react-native";

// FilterBar is a stateless controlled component.
// All state is managed by the parent to keep filtering logic centralized.
export default function FilterBar({
  search,
  setSearch,
  minValue,
  setMinValue,
  minTitles,
  setMinTitles
}) {
  return (
    <View style={styles.container}>
      <TextInput
      // Controlled input for team name search
        placeholder="Search team"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
        
      />

      <TextInput
      // Numeric input for minimum team value (in millions)
        placeholder="Min value (in millions)"
        value={minValue}
        onChangeText={setMinValue}
        keyboardType="numeric"
        style={styles.input}
      />

      <TextInput
      // Numeric input for minimum number of league titles
        placeholder="Min league titles"
        value={minTitles}
        onChangeText={setMinTitles}
        keyboardType="numeric"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16
  },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8
  }
});

