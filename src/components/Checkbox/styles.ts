import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: theme.COLORS.GRAY_400,
    borderRadius: 6,
  },
  label: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_600,
  },
  checked: {
    backgroundColor: theme.COLORS.PURPLE_BASE,
    borderWidth: 1,
    borderColor: theme.COLORS.PURPLE_BASE,
  },
  radio: {},
});
