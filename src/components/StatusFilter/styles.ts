import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    gap: theme.SPACING.SM,
  },
  label: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_700,
  },
  group: {
    gap: theme.SPACING.XS,
  },
});
