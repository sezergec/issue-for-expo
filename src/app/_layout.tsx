import { ImageBackground } from "expo-image";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ImageBackground
      source={require("@/assets/images/background.jpg")}
      style={{ flex: 1 }}
      contentFit="cover"
    >
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "transparent" },
        }}
      >
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(protected)" options={{ headerShown: false }} />
      </Stack>
    </ImageBackground>
  );
}
