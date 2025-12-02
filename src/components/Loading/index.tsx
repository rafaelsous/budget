import { ActivityIndicator } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

export function Loading() {
  return (
    <ActivityIndicator
      style={styles.container}
      size="small"
      color={theme.COLORS.PURPLE_BASE}
    />
  );
}
