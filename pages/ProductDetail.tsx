// pages/ProductDetail.tsx
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function ProductDetail({ route }: any) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price} บาท</Text>
      <Text style={styles.desc}>{product.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1 },
  image: { width: "100%", height: 250, borderRadius: 10 },
  name: { fontSize: 24, fontWeight: "bold", marginTop: 20 },
  price: { fontSize: 18, color: "#3b82f6", marginTop: 10 },
  desc: { fontSize: 16, marginTop: 20, lineHeight: 22 },
});
