import { Link, Stack, useRouter } from "expo-router";
import { Text, View, StyleSheet, Button } from "react-native";

export default function Index() {
  const router = useRouter();

  async function hitAPI() {
    const res = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/hello`);
    const data = await res.json();
    console.log(data);
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: "Home",
          headerRight: () => (
            <Button
              title="Generate"
              onPress={() => {
                router.push("/generation");
              }}
            />
          ),
        }}
      />
      <View style={styles.container}>
        <Text>home...</Text>
        <Button title="Hit API" onPress={hitAPI}></Button>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
