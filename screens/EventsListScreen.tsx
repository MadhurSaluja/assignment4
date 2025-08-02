import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebaseConfig";

export default function EventsListScreen({ navigation }: any) {
  const [allEvents, setAllEvents] = useState<any[]>([]);
  const [favCollection, setFavCollection] = useState<any[]>([]);

  const fetchEventsFromFirestore = async () => {
    try {
      const refToCollection = collection(db, "Events");
      const querySnapshot = await getDocs(refToCollection);
      const tempEvents: any[] = [];

      querySnapshot.forEach((doc) => {
        const extracted = {
          id: doc.id,
          title: doc.data().Title,
          date: doc.data().Date,
          time: doc.data().Time,
          location: doc.data().Location,
          description: doc.data().Description,
          image: doc.data().Image,
        };
        tempEvents.push(extracted);
      });

      setAllEvents(tempEvents);
    } catch (error) {
      console.log("Error fetching events:", error);
    }
  };

  useEffect(() => {
    fetchEventsFromFirestore();
  }, []);

  const RenderEventCard = ({ event }: any) => (
    <TouchableOpacity
      style={styles.buttonStyle}
      onPress={() => {
        navigation.navigate("EventDetailsScreen", {
          selectedEvent: event,
          favList: favCollection,
          updateFavList: setFavCollection,
        });
      }}
    >
      <Image source={{ uri: event.image }} style={styles.image} />
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.details}>
        {event.date} - {event.time}
      </Text>
      <Text style={styles.details}>{event.location}</Text>
    </TouchableOpacity>
  );

  
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("FavoritesScreen", {
            favList: favCollection,
            updateFavList: setFavCollection,
          })
        }
        style={styles.favButton}
      >
        <Text style={styles.favButtonText}>Go to Favorites</Text>
      </TouchableOpacity>

      <FlatList
        keyExtractor={(item) => item.id}
        data={allEvents}
        renderItem={({ item }) => <RenderEventCard event={item} />}
      />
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
  buttonStyle: {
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
  favButton: {
    marginVertical: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#FF5666",
    borderRadius: 8,
  },
  favButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
