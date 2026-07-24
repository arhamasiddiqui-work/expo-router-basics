import { Link, Stack } from "expo-router";
import { Text, View, StyleSheet, Button } from "react-native";

export default function Profile() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Profile",
          headerRight: () => <Button title="Edit" onPress={() => {}} />,
        }}
      />
      <View style={styles.container}>
        <Text>profile...</Text>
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
