import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.COLORS.GRAY_100,
    borderWidth: 1,
    borderColor: theme.COLORS.GRAY_300,
    borderRadius: 10,
  },
  header: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    paddingRight: 20,
    flexDirection: "row",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.GRAY_300,
  },
  icon: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.COLORS.PURPLE_LIGHT,
    borderRadius: 8,
  },
  title: {
    maxWidth: 266,
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.LG,
    color: theme.COLORS.GRAY_700,
    lineHeight: 24,
  },
  content: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 12,
  },
  infoGroup: {
    width: "50%",
    gap: 4,
  },
  label: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_600,
  },
  value: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_700,
  },
  dateInfoGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
