// pages/UserProfile.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function UserProfile() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>User Profile</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, fontWeight: "bold" },
});
