import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import EventsStack from "./navigation/EventsStack";

export default function App() {
  return (
    <NavigationContainer>
      <EventsStack />
    </NavigationContainer>
  );
}
