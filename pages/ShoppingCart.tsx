// pages/ShoppingCart.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ShoppingCart() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Your shopping cart (10 items)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, fontWeight: "bold" },
});
