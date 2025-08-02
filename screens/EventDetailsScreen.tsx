import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
export default function EventDetailsScreen({ navigation, route }: any) {
  const selectedEvent = route.params.selectedEvent;
  const favList = route.params.favList;
  const updateFavList = route.params.updateFavList;
  const [isMarkedFavorite, setIsMarkedFavorite] = useState(false);
  useEffect(() => {
    let matchFound = false;
    for (let i = 0; i < favList.length; i++) {
      if (favList[i].id === selectedEvent.id) {
        matchFound = true;
        break;
      }
    }
    setIsMarkedFavorite(matchFound);
  }, [favList]);
  const switchFavoriteStatus = () => {
    if (isMarkedFavorite) {
      const updatedList = [];
      for (let i = 0; i < favList.length; i++) {
        if (favList[i].id !== selectedEvent.id) {
          updatedList.push(favList[i]);
        }
      }
      updateFavList(updatedList);
    } else {
      updateFavList([...favList, selectedEvent]);
    }
    setIsMarkedFavorite(!isMarkedFavorite);
  };



  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: selectedEvent.image }} style={styles.image} />
      <Text style={styles.title}>{selectedEvent.title}</Text>
      <Text style={styles.details}>
        {selectedEvent.date} at {selectedEvent.time}
      </Text>
      <Text style={styles.details}>Location: {selectedEvent.location}</Text>
      <Text style={styles.description}>{selectedEvent.description}</Text>
      <TouchableOpacity style={styles.favoriteButton} onPress={switchFavoriteStatus}>
        <Text style={styles.favoriteButtonText}>
          {isMarkedFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.favButton}
        onPress={() =>
          navigation.navigate("FavoritesScreen", {
            favList,
            updateFavList,
          })
        }
      >
        <Text style={styles.favButtonText}>Go to Favorites</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#FFCCC9",
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: "black",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 10,
    color: "#FF5666",
  },
  details: {
    fontSize: 18,
    color: "black",
    marginBottom: 5,
    fontStyle: "italic",
  },
  description: {
    fontSize: 18,
    color: "black",
    marginTop: 5,
    fontStyle: "italic",
  },
  favoriteButton: {
    marginTop: 25,
    padding: 15,
    backgroundColor: "#FF5666",
    borderRadius: 8,
    alignItems: "center",
  },
  favoriteButtonText: {
    fontSize: 20,
    color: "white",
    fontWeight: "600",
  },
  favButton: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#FF5666",
    borderRadius: 8,
    alignItems: "center",
  },
  favButtonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "600",
  },
});
