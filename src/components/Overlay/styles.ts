import theme from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(38, 38, 44, 0.35)",
  },
  header: {
    paddingTop: theme.SPACING.XL,
    paddingBottom: theme.SPACING.LG,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.LG,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.BORDER,
  },
  dialog: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: theme.COLORS.WHITE,
    borderTopLeftRadius: theme.RADIUS.XL,
    borderTopRightRadius: theme.RADIUS.XL,
    zIndex: 10,
  },
  title: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
  content: {
    flex: 1,
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    gap: theme.SPACING.XL,
  },
  footer: {
    paddingBottom: theme.SPACING.XL,
  },
});
