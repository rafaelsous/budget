import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    gap: theme.SPACING.LG,
    backgroundColor: theme.COLORS.WHITE,
    borderWidth: 1,
    borderColor: theme.COLORS.BORDER,
    borderRadius: theme.RADIUS.LG,
  },
  icon: {
    width: theme.TOUCH_TARGET,
    height: theme.TOUCH_TARGET,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.COLORS.PURPLE_LIGHT,
    borderRadius: theme.RADIUS.PILL,
  },
  content: {
    flex: 1,
    minWidth: 0,
    gap: theme.SPACING.MD,
  },
  subtotal: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.MD,
  },
  label: {
    flexShrink: 1,
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_600,
  },
  subtotalValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_600,
  },
  discount: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.MD,
  },
  discountGroup: {
    flexShrink: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.SM,
  },
  discountBadge: {
    paddingVertical: theme.SPACING.XS,
    paddingHorizontal: theme.SPACING.SM,
    backgroundColor: theme.COLORS.GREEN_LIGHT,
    borderRadius: theme.RADIUS.PILL,
  },
  percent: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.XS,
    lineHeight: 18,
    color: theme.COLORS.GREEN_DARK,
  },
  discountValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GREEN_DARK,
  },
  separator: {
    width: "100%",
    height: 1,
    backgroundColor: theme.COLORS.BORDER,
  },
  total: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.MD,
  },
  totalLabel: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_700,
  },
  currencySymbol: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    lineHeight: 18,
    color: theme.COLORS.GRAY_600,
  },
  totalValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.LG,
    lineHeight: 26,
    color: theme.COLORS.GRAY_700,
  },
});
