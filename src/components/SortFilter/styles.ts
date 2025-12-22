import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  label: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_500,
  },
  group: {
    gap: 12,
  },
});
