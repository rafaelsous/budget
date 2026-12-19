import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    height: theme.CONTROL_HEIGHT,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.SM,
    backgroundColor: theme.COLORS.GRAY_100,
    borderWidth: 1,
    borderColor: theme.COLORS.BORDER_STRONG,
    // Campo de uma linha em pílula, igual aos botões.
    borderRadius: theme.RADIUS.PILL,
  },
  focused: {
    borderColor: theme.COLORS.PURPLE_BASE,
    backgroundColor: theme.COLORS.WHITE,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_700,
    lineHeight: 24,
  },
  // Área de texto não vira pílula (cortaria as linhas); usa o maior
  // raio da escala, com respiro interno maior.
  textarea: {
    height: 128,
    paddingVertical: theme.SPACING.LG,
    borderRadius: theme.RADIUS.XL,
  },
  textareaContainer: {
    alignItems: "flex-start",
  },
  prefix: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_500,
    lineHeight: 24,
  },
  suffix: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_500,
    lineHeight: 24,
  },
});
