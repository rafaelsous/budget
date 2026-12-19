import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    minHeight: theme.TOUCH_TARGET,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.MD,
  },
  radio: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: theme.COLORS.BORDER_STRONG,
    borderRadius: theme.RADIUS.PILL,
  },
  radioSelected: {
    borderWidth: 7,
    borderColor: theme.COLORS.PURPLE_BASE,
  },
  label: {
    flexShrink: 1,
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
});
