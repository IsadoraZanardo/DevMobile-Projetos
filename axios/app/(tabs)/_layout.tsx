import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "POST" }} />
      <Tabs.Screen name="todo" options={{ title: "TO DO" }} />
      <Tabs.Screen name="users" options={{ title: "USERS" }} />
    </Tabs>
  );
}