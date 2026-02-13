import React, { useEffect, useState } from "react";
import { View, FlatList, Text, ActivityIndicator, StyleSheet } from "react-native";
import { fetchFoodItems } from "../api/api";
import FoodCard from "../components/FoodCard";
import { FoodItem } from "../types";

const HomeScreen = ({ navigation }: any) => {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFoodItems()
      .then(data => setItems(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator style={styles.centered} size="large" />;
  if (error) return <Text style={styles.centered}>Error: {error}</Text>;
  if (!items.length) return <Text style={styles.centered}>No items found</Text>;

  return (
    <FlatList
      data={items}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <FoodCard item={item} onPress={() => navigation.navigate("Details", { item })} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  centered: { flex: 1, textAlign: "center", textAlignVertical: "center" }
});

export default HomeScreen;
