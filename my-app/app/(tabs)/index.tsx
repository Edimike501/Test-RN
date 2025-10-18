import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      className="text-secondary"
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
      }}>
      <Text className="text-secondary">
        Edit app/index.tsx to edit this screen.
      </Text>
      {/* <Link href="/onboarding">Onboarding</Link> */}
      <Link href="/movies/avengers">Avengers</Link>
    </View>
  );
}
