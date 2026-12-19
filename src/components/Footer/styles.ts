import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingTop: theme.SPACING.MD,
    paddingBottom: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.SPACING.MD,
    backgroundColor: theme.COLORS.WHITE,
    borderTopWidth: 1,
    borderTopColor: theme.COLORS.BORDER,
  },
});
