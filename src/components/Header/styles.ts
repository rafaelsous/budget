import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 72,
    paddingHorizontal: theme.SPACING.XL,
    paddingVertical: theme.SPACING.MD,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.MD,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.BORDER,
    backgroundColor: theme.COLORS.WHITE,
  },
  title: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
});
