import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { FoodItem } from "../types";

interface Props {
  item: FoodItem;
  onPress: () => void;
}

const FoodCard: React.FC<Props> = ({ item, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    {item.image && <Image source={{ uri: item.image }} style={styles.image} />}
    <View style={{ padding: 8 }}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>Rating: {item.rating}</Text>
      {item.category && <Text>Category: {item.category}</Text>}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    margin: 8,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 3
  },
  image: { width: "100%", height: 150 },
  title: { fontSize: 16, fontWeight: "bold" },
});

export default FoodCard;
