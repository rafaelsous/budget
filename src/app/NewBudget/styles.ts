import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    marginTop: 20,
    paddingHorizontal: 20,
    gap: 20,
  },
  statusSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 12,
  },
  statusItem: {
    width: "50%",
  },
  title: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.LG,
    color: theme.COLORS.PURPLE_BASE,
  },
});
