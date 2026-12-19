import { ActivityIndicator } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

export function Loading() {
  return (
    <ActivityIndicator
      style={styles.container}
      size="large"
      color={theme.COLORS.PURPLE_BASE}
    />
  );
}
