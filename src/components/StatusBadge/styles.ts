import { StyleSheet } from "react-native";

import theme from "@/theme";

import { BudgetStatus } from "@/utils/BudgetStatus";

export const styles = (status: BudgetStatus) => {
  const colors = {
    draft: {
      dot: theme.COLORS.GRAY_500,
      label: theme.COLORS.GRAY_600,
      background: theme.COLORS.GRAY_200,
    },
    sent: {
      dot: theme.COLORS.BLUE_BASE,
      label: theme.COLORS.BLUE_DARK,
      background: theme.COLORS.BLUE_LIGHT,
    },
    approved: {
      dot: theme.COLORS.GREEN_BASE,
      label: theme.COLORS.GREEN_DARK,
      background: theme.COLORS.GREEN_LIGHT,
    },
    declined: {
      dot: theme.COLORS.RED_BASE,
      label: theme.COLORS.RED_DARK,
      background: theme.COLORS.RED_LIGHT,
    },
  };

  const selected = colors[status];

  return StyleSheet.create({
    container: {
      minHeight: 32,
      paddingVertical: theme.SPACING.XS,
      paddingHorizontal: theme.SPACING.MD,
      flexDirection: "row",
      alignItems: "center",
      gap: theme.SPACING.SM,
      backgroundColor: selected.background,
      borderRadius: theme.RADIUS.PILL,
    },
    dot: {
      width: 8,
      height: 8,
      backgroundColor: selected.dot,
      borderRadius: theme.RADIUS.PILL,
    },
    label: {
      fontFamily: theme.FONT_FAMILY.BOLD,
      fontSize: theme.FONT_SIZE.XS,
      lineHeight: 18,
      color: selected.label,
    },
  });
};
