
import React from "react";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#087A50",
        tabBarInactiveTintColor: "#777777",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Home", tabBarLabel: "Home" }}
      />

      <Tabs.Screen
        name="explore"
        options={{ title: "Explore", tabBarLabel: "Explore" }}
      />

      <Tabs.Screen
        name="cart"
        options={{ title: "Cart", tabBarLabel: "Cart" }}
      />
    </Tabs>
  );
}
