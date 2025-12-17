import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingLeft: 16,
    paddingRight: 20,
    flexDirection: "row",
    gap: 16,
    backgroundColor: theme.COLORS.GRAY_100,
    borderWidth: 1,
    borderColor: theme.COLORS.GRAY_300,
    borderRadius: 10,
  },
  icon: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.COLORS.PURPLE_LIGHT,
    borderRadius: 8,
  },
  content: {
    flex: 1,
    gap: 8,
  },
  infoGroup: {
    gap: 2,
  },
  subtotal: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_600,
  },
  subtotalValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_600,
    textDecorationStyle: "dashed",
  },
  discount: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  discountGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  discountBadge: {
    paddingVertical: 2,
    paddingHorizontal: 6,
    gap: 8,
    backgroundColor: theme.COLORS.GREEN_LIGHT,
    borderRadius: 6,
  },
  percent: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GREEN_DARK,
  },
  discountValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GREEN_DARK,
  },
  separator: {
    width: "100%",
    height: 1,
    backgroundColor: theme.COLORS.GRAY_300,
  },
  total: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  value: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_700,
  },
  totalLabel: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_700,
  },
  currencySymbol: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_700,
  },
  totalValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.LG,
    color: theme.COLORS.GRAY_700,
  },
});
