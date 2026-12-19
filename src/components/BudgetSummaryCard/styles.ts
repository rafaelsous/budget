import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.COLORS.WHITE,
    borderWidth: 1,
    borderColor: theme.COLORS.BORDER,
    borderRadius: theme.RADIUS.LG,
  },
  header: {
    paddingVertical: theme.SPACING.LG,
    paddingHorizontal: theme.SPACING.XL,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.LG,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.BORDER,
  },
  icon: {
    width: theme.TOUCH_TARGET,
    height: theme.TOUCH_TARGET,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.COLORS.PURPLE_LIGHT,
    borderRadius: theme.RADIUS.PILL,
  },
  title: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.LG,
    color: theme.COLORS.GRAY_700,
    lineHeight: 26,
  },
  content: {
    paddingVertical: theme.SPACING.LG,
    paddingHorizontal: theme.SPACING.XL,
    gap: theme.SPACING.LG,
  },
  infoGroup: {
    flex: 1,
    minWidth: 0,
    gap: theme.SPACING.XS,
  },
  label: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    lineHeight: 18,
    color: theme.COLORS.GRAY_600,
  },
  value: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    lineHeight: 21,
    color: theme.COLORS.GRAY_700,
  },
  dateInfoGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.SPACING.LG,
  },
});
