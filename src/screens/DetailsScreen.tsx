import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, Button } from "react-native";
import { useFavorites } from "../hooks/useFavorites";

const DetailsScreen = ({ route }: any) => {
  const { item } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <ScrollView style={styles.container}>
      {item.image && <Image source={{ uri: item.image }} style={styles.image} />}
      <Text style={styles.title}>{item.title}</Text>
      <Text>Rating: {item.rating}</Text>
      {item.description && <Text>{item.description}</Text>}
      <Button
        title={isFavorite(item.id) ? "Remove from Favorites" : "Add to Favorites"}
        onPress={() => toggleFavorite(item.id)}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  image: { width: "100%", height: 250, borderRadius: 8 },
  title: { fontSize: 20, fontWeight: "bold", marginVertical: 8 },
});

export default DetailsScreen;
