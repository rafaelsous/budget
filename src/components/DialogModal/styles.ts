import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "absolute",
  },
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.SPACING.XL,
    backgroundColor: "rgba(38, 38, 44, 0.45)",
  },
  content: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: theme.COLORS.WHITE,
    borderRadius: theme.RADIUS.XL,
    overflow: "hidden",
  },
  header: {
    paddingTop: theme.SPACING.XXL,
    paddingHorizontal: theme.SPACING.XXL,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.LG,
  },
  title: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
  body: {
    paddingTop: theme.SPACING.MD,
    paddingHorizontal: theme.SPACING.XXL,
  },
  message: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_600,
    verticalAlign: "top",
    lineHeight: 26,
  },
  footer: {
    paddingTop: theme.SPACING.XXL,
    paddingBottom: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.MD,
  },
});
