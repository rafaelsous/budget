import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.COLORS.GRAY_200,
  },
  content: {
    paddingTop: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    gap: theme.SPACING.LG,
  },
  statusSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: theme.SPACING.XS,
  },
  statusItem: {
    width: "50%",
    paddingRight: theme.SPACING.MD,
  },
  investimentSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.LG,
  },
  label: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
  subtotalGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.MD,
  },
  totalItens: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_600,
  },
  subtotalCurrency: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_600,
  },
  subtotalValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
  discountGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.MD,
  },
  discountCurrency: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.RED_DARK,
  },
  discountValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
  },
  investimentFooter: {
    paddingVertical: theme.SPACING.LG,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.LG,
    backgroundColor: theme.COLORS.GRAY_100,
  },
  footerLabel: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
  totalGroup: {
    gap: theme.SPACING.XS,
  },
  discountTotal: {
    alignSelf: "flex-end",
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_600,
    textDecorationLine: "line-through",
  },
  totalCurrency: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_600,
  },
  totalValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.XL,
    lineHeight: 30,
    color: theme.COLORS.GRAY_700,
  },
  emptyList: {
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: theme.COLORS.BORDER_STRONG,
    borderRadius: theme.RADIUS.LG,
    backgroundColor: theme.COLORS.GRAY_100,
  },
  emptyListText: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 22,
    color: theme.COLORS.GRAY_600,
  },
});
