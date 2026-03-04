import React from "react";
import { Modal, View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function DistanceModal({
  visible,
  team,
  distance,
  onClose
}) {
  // Prevent rendering the modal when no team is selected.
// This avoids unnecessary UI work and edge-case errors.
  if (!team) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>{team.name}</Text>
          {/*Distance to stadium button works with slight delay */}
          <Text style={styles.text}>
            Distance to stadium: {distance} km
          </Text>

          <TouchableOpacity onPress={onClose} style={styles.button}>
            <Text style={{ color: "#fff" }}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.3)"
  },
  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10
  },
  text: {
    marginBottom: 20
  },
  button: {
    backgroundColor: "#000",
    padding: 12,
    borderRadius: 8,
    alignItems: "center"
  }
});

