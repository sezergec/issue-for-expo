import { NativeTabs } from "expo-router/unstable-native-tabs";

export default function TabsLayout() {
  return (
    <>
      <NativeTabs>
        <NativeTabs.Trigger
          name="(home)"
          contentStyle={{ backgroundColor: "transparent" }}
        >
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "moon.zzz", selected: "moon.zzz.fill" }}
            md="bedtime"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger
          name="profile"
          contentStyle={{ backgroundColor: "transparent" }}
        >
          <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "sparkles", selected: "sparkles" }}
            md="auto_awesome"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
    </>
  );
}
