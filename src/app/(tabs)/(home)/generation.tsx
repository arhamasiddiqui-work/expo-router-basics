import { Stack, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Generation() {
  const router = useRouter();
  return (
    <>
      {/* <Stack.Toolbar : iOS Bottom Accessory OR Android Accessory */}
      {/* <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button onPress={() => router.back()} icon={"trash"} />
      </Stack.Toolbar>
      <Stack.Toolbar placement="bottom">
        <Stack.Toolbar.Button
          onPress={() => router.back()}
          icon={"square.and.arrow.up"}
        />
        <Stack.Toolbar.Button
          onPress={() => router.back()}
          icon={"square.and.arrow.down"}
        />
      </Stack.Toolbar> */}

      <View style={styles.container}>
        <Text>Generation</Text>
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
