import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    height: theme.CONTROL_HEIGHT,
    paddingHorizontal: theme.SPACING.SM,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.XS,
    backgroundColor: theme.COLORS.GRAY_100,
    borderWidth: 1,
    borderColor: theme.COLORS.BORDER_STRONG,
    borderRadius: theme.RADIUS.PILL,
  },
  // Botões de diminuir/aumentar redondos; com o hitSlop, a área de
  // toque passa dos 48 mínimos sem estourar a altura do controle.
  stepButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.COLORS.WHITE,
    borderRadius: theme.RADIUS.PILL,
  },
  value: {
    minWidth: 36,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
    textAlign: "center",
  },
});
