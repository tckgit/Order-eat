// import { Slot } from "expo-router";
import { Redirect, Tabs } from "expo-router";

export default function _layout() {
  const isAuthenticated = false;

  if (isAuthenticated) return <Redirect href="/sign-in" />;

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
    </Tabs>
  );

  //   return <Slot />;
  //   return null;
}
