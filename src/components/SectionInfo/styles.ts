import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.COLORS.WHITE,
    borderWidth: 1,
    borderColor: theme.COLORS.BORDER,
    borderRadius: theme.RADIUS.LG,
    overflow: "hidden",
  },
  header: {
    paddingHorizontal: theme.SPACING.XL,
    paddingVertical: theme.SPACING.LG,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.MD,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.BORDER,
  },
  title: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_700,
  },
  content: {
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    gap: theme.SPACING.LG,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: theme.COLORS.BORDER,
  },
});
