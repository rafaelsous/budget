import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    // A linha inteira é o alvo de toque, com altura mínima de 48.
    minHeight: theme.TOUCH_TARGET,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.MD,
  },
  checkbox: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: theme.COLORS.BORDER_STRONG,
    // Quadrado com cantos arredondados, nao redondo.
    borderRadius: 8,
  },
  label: {
    flexShrink: 1,
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
  checked: {
    backgroundColor: theme.COLORS.PURPLE_BASE,
    borderColor: theme.COLORS.PURPLE_BASE,
  },
});
