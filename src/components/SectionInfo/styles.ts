import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: theme.COLORS.GRAY_300,
    borderRadius: 10,
    overflow: "hidden",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.GRAY_300,
  },
  title: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_500,
  },
  content: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 20,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: theme.COLORS.GRAY_300,
  },
});
