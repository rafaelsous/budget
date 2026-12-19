import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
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
  headerText: {
    flex: 1,
    minWidth: 0,
    gap: theme.SPACING.XS,
  },
  title: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
  subtitle: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_500,
  },
  scroll: {
    flexShrink: 1,
  },
  content: {
    paddingVertical: theme.SPACING.XL,
    paddingHorizontal: theme.SPACING.XL,
    gap: theme.SPACING.LG,
  },
  amountGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.SPACING.MD,
  },
  focused: {
    borderColor: theme.COLORS.PURPLE_BASE,
    backgroundColor: theme.COLORS.WHITE,
  },
  inputContainer: {
    flex: 1,
    minWidth: 0,
    height: theme.CONTROL_HEIGHT,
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
    height: "100%",
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    lineHeight: 24,
    color: theme.COLORS.GRAY_700,
  },
});
