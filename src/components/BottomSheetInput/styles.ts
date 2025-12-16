import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  inputContainer: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: theme.COLORS.GRAY_100,
    borderWidth: 1,
    borderColor: theme.COLORS.GRAY_300,
    borderRadius: 999,
  },
  input: {
    flex: 1,
    height: 56,
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_700,
  },
  focused: {
    borderColor: theme.COLORS.PURPLE_BASE,
  },
  textarea: {
    height: 120,
    paddingVertical: 12,
    borderRadius: 20,
  },
});
