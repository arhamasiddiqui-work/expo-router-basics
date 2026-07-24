import { Stack } from "expo-router";

export default function RootLayout() {
  // const isAuthenticated = false;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* <Stack.Protected guard={isAuthenticated}></Stack.Protected> */}
      <Stack.Screen name="(tabs)" />

      {/* <Stack.Protected guard={isAuthenticated}></Stack.Protected> */}
      <Stack.Screen
        name="explore"
        options={{
          title: "Explore Screen",
          headerBackButtonDisplayMode: "minimal",
        }}
      />
    </Stack>
  );
}
