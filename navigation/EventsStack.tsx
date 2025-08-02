import { createNativeStackNavigator } from "@react-navigation/native-stack";
import EventsListScreen from "../screens/EventsListScreen";
import EventDetailsScreen from "../screens/EventDetailsScreen";
import FavoritesScreen from "../screens/FavoritesScreen";

const Stack = createNativeStackNavigator();

export default function EventsStack() {
  return (
    <Stack.Navigator initialRouteName="EventsListScreen">
      <Stack.Screen name="EventsListScreen" component={EventsListScreen} />
      <Stack.Screen name="EventDetailsScreen" component={EventDetailsScreen} />
      <Stack.Screen name="FavoritesScreen" component={FavoritesScreen} />
    </Stack.Navigator>
  );
}
