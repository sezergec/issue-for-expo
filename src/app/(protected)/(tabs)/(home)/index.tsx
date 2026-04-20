import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View>
      <Link href="/(protected)/available">
        <Text style={{ fontSize: 20, fontWeight: "bold", color: "white" }}>
          IndexScreen
        </Text>
      </Link>
    </View>
  );
}
