import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    marginTop: 20,
    paddingHorizontal: 20,
    gap: 20,
  },
  statusSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 12,
  },
  statusItem: {
    width: "50%",
  },
  investimentSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  label: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_700,
  },
  subtotalGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  totalItens: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_600,
  },
  subtotalCurrency: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_700,
  },
  subtotalValue: {
    fontSize: theme.FONT_SIZE.SM,
  },
  discountGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  percentInput: {
    flexDirection: "row",
    gap: 8,
  },
  discountCurrency: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.RED_BASE,
  },
  discountValue: {
    fontSize: theme.FONT_SIZE.SM,
  },
  investimentFooter: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: theme.COLORS.GRAY_100,
  },
  footerLabel: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_700,
  },
  totalGroup: {
    gap: 4,
  },
  discountTotal: {
    alignSelf: "flex-end",
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_600,
    textDecorationLine: "line-through",
  },
  totalCurrency: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_700,
  },
  totalValue: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.LG,
  },
  amountGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  emptyList: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: theme.COLORS.GRAY_300,
    borderRadius: 10,
    backgroundColor: theme.COLORS.GRAY_100,
  },
  emptyListText: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_400,
  },
});
