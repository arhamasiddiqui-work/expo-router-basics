import { Tabs, usePathname } from "expo-router";
import { House, User } from "lucide-react-native";
import { NativeTabs } from "expo-router/unstable-native-tabs";

export default function TabsLayout() {
  const path = usePathname();
  return (
    // for web:
    <Tabs>
      <Tabs.Screen
        name="(home)"
        options={{
          headerShown: false,
          title: "Home",
          tabBarStyle: { display: path === "/generation" ? "none" : "flex" },
          tabBarIcon: ({ color, size }) => <House color={color} size={size} />,
        }}
      />

      <Tabs.Screen
        name="(profile)"
        options={{
          headerShown: false,
          title: "Profile",
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>

    // for ios & android:
    // <NativeTabs  hidden={path==="/generation"}>
    //   <NativeTabs.Trigger name="(home)">
    //     <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
    //     <NativeTabs.Trigger.Icon sf="house.fill" drawable="home" />
    //   </NativeTabs.Trigger>
    //   <NativeTabs.Trigger name="(profile)">
    //     <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
    //     <NativeTabs.Trigger.Icon sf="person.fill" drawable="profile" />
    //   </NativeTabs.Trigger>
    // </NativeTabs>
  );
}
