import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";

import theme from "@/theme";

import { AppRoutes } from "./app.routes";

export function Routes() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.COLORS.WHITE }}>
      <NavigationContainer>
        <AppRoutes />
      </NavigationContainer>
    </SafeAreaView>
  );
}
