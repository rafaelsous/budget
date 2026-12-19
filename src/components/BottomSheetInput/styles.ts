import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  inputContainer: {
    minHeight: theme.CONTROL_HEIGHT,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.SM,
    backgroundColor: theme.COLORS.GRAY_100,
    borderWidth: 1,
    borderColor: theme.COLORS.BORDER_STRONG,
    borderRadius: theme.RADIUS.PILL,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: theme.CONTROL_HEIGHT,
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_700,
    lineHeight: 24,
  },
  focused: {
    borderColor: theme.COLORS.PURPLE_BASE,
    backgroundColor: theme.COLORS.WHITE,
  },
  textarea: {
    height: 128,
    paddingVertical: theme.SPACING.LG,
    borderRadius: theme.RADIUS.XL,
  },
  textareaContainer: {
    alignItems: "flex-start",
  },
});
