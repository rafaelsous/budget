import { StyleSheet, Text, View } from "react-native";
import {
  Lato_400Regular,
  Lato_700Bold,
  useFonts,
} from "@expo-google-fonts/lato";

import theme from "@/theme";

import { Icon } from "@/components/Icon";
import { Loading } from "@/components/Loading";

export default function App() {
  const [fontsLoaded] = useFonts({
    Lato_400Regular,
    Lato_700Bold,
  });

  if (!fontsLoaded) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <Icon name="shop" size={64} color={theme.COLORS.RED_BASE} />
      <Text style={styles.title}>Hello Budget!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.LG,
    color: theme.COLORS.PURPLE_BASE,
  },
});
