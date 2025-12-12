// pages/MainPage.tsx
import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { items } from "../data/items";

export default function MainPage({ navigation }: any) {
  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Detail", { product: item })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.price}>{item.price} บาท</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fff", flex: 1 },
  card: {
    flexDirection: "row",
    marginBottom: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 10,
  },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { marginLeft: 10, justifyContent: "center" },
  title: { fontSize: 16, fontWeight: "bold" },
  price: { marginTop: 5, color: "#3b82f6" },
});
