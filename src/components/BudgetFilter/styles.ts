import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  header: {
    paddingTop: theme.SPACING.XL,
    paddingBottom: theme.SPACING.LG,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.LG,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.BORDER,
  },
  title: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
  content: {
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    gap: theme.SPACING.XXL,
  },
});
