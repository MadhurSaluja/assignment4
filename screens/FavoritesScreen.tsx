import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    Alert,
  } from "react-native";
  import { useState } from "react";
  export default function FavoritesScreen({ navigation, route }: any) {
    const initialFavs = route.params.favList;
    const [favEvents, setFavEvents] = useState(initialFavs);
    const removeEvent = (eventId: string) => {
      const updatedList = favEvents.filter((evt: any) => evt.id !== eventId);
      setFavEvents(updatedList);
    };
  

    const handleClearAll = () => {
      Alert.alert(
        "Clear All Favorites",
        "Are you sure you want to remove all favorite events?",
        [
          { text: "Cancel", style: "default" },
          {
            text: "Clear All",
            style: "destructive",
            onPress: () => setFavEvents([]),
          },
        ]
      );
    };
    const FavoriteCard = ({ event }: any) => (
      <View style={styles.card}>
        <TouchableOpacity
          style={{ width: "100%" }}
          onPress={() =>
            navigation.navigate("EventDetailsScreen", {
              selectedEvent: event,
              favList: favEvents,
              updateFavList: setFavEvents,
            })
          }
        >

          <Image source={{ uri: event.image }} style={styles.image} />
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.details}>
            {event.date} - {event.time}
          </Text>
          <Text style={styles.details}>{event.location}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => removeEvent(event.id)}
          style={styles.removeButton}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    );
  

    
    return (
      <View style={styles.container}>
        {favEvents.length === 0 ? (
          <Text style={styles.emptyText}>No favourites yet</Text>
        ) : (
          <>
            <TouchableOpacity onPress={handleClearAll} style={styles.clearButton}>
              <Text style={styles.clearButtonText}>Clear All Favorites</Text>
            </TouchableOpacity>
            <FlatList
              data={favEvents}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <FavoriteCard event={item} />}
            />
          </>
        )}
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#FFCCC9",
      alignItems: "center",
      justifyContent: "center",
    },
    card: {
      marginVertical: 10,
      alignItems: "center",
      justifyContent: "center",
      width: "90%",
      paddingHorizontal: 30,
      paddingVertical: 10,
      borderRadius: 10,
      backgroundColor: "#f1f2f6",
    },
    image: {
      width: "100%",
      height: 200,
      borderRadius: 10,
    },
    title: {
      fontSize: 22,
      fontWeight: "700",
      marginTop: 10,
      color: "#FF5666",
    },
    details: {
      fontSize: 16,
      color: "black",
    },
    emptyText: {
      fontSize: 18,
      color: "gray",
      marginTop: 40,
    },
    removeButton: {
      marginTop: 10,
      paddingVertical: 8,
      paddingHorizontal: 20,
      backgroundColor: "#ff6b81",
      borderRadius: 6,
    },
    removeButtonText: {
      color: "white",
      fontSize: 14,
      fontWeight: "600",
    },
    clearButton: {
      marginVertical: 10,
      paddingHorizontal: 20,
      paddingVertical: 10,
      backgroundColor: "#FF5666",
      borderRadius: 8,
    },
    clearButtonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "600",
    },
  });
  