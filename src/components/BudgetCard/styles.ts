import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    minHeight: 96,
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: theme.SPACING.LG,
    backgroundColor: theme.COLORS.WHITE,
    borderWidth: 1,
    borderColor: theme.COLORS.BORDER,
    borderRadius: theme.RADIUS.LG,
  },
  textGroup: {
    flex: 1,
    minWidth: 0,
    justifyContent: "space-between",
    gap: theme.SPACING.SM,
  },
  title: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_700,
    lineHeight: 24,
  },
  customer: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_600,
  },
  currencyGroup: {
    flexShrink: 0,
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: theme.SPACING.SM,
  },
  currencySimbol: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    lineHeight: 18,
    color: theme.COLORS.GRAY_600,
    alignItems: "flex-end",
  },
  currencyValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
});
