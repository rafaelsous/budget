import { StyleSheet } from "react-native";

import theme from "@/theme";

import { BudgetStatus } from "@/utils/BudgetStatus";

export const styles = (status: BudgetStatus) => {
  const colors = {
    draft: {
      dot: theme.COLORS.GRAY_400,
      label: theme.COLORS.GRAY_500,
      background: theme.COLORS.GRAY_300,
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
      paddingVertical: 4,
      paddingHorizontal: 8,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      backgroundColor: selected.background,
      borderRadius: 6,
    },
    dot: {
      width: 8,
      height: 8,
      backgroundColor: selected.dot,
      borderRadius: 999,
    },
    label: {
      fontFamily: theme.FONT_FAMILY.BOLD,
      fontSize: theme.FONT_SIZE.XS,
      color: selected.label,
    },
  });
};
