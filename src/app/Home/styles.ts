import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 24,
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.GRAY_300,
  },
  textGroup: {
    gap: 2,
  },
  title: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.LG,
    color: theme.COLORS.PURPLE_BASE,
  },
  subtitle: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_500,
  },
  filter: {
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
});
