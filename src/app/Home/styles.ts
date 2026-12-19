import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.COLORS.GRAY_200,
  },
  header: {
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.LG,
    backgroundColor: theme.COLORS.WHITE,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.BORDER,
  },
  content: {
    flex: 1,
    paddingTop: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    gap: theme.SPACING.LG,
  },
  textGroup: {
    flex: 1,
    minWidth: 0,
    gap: theme.SPACING.XS,
  },
  title: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.XL,
    lineHeight: 30,
    color: theme.COLORS.GRAY_700,
  },
  subtitle: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_600,
  },
  emptyList: {
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: theme.COLORS.BORDER_STRONG,
    borderRadius: theme.RADIUS.LG,
    backgroundColor: theme.COLORS.WHITE,
  },
  emptyListText: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 22,
    color: theme.COLORS.GRAY_600,
  },
});
