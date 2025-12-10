import { StyleSheet } from "react-native";

import theme from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  content: {
    paddingHorizontal: 20,
    gap: 24,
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
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  filterSection: {
    gap: 16,
  },
  filterLabel: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.XS,
    color: theme.COLORS.GRAY_500,
  },
  statusGroup: {
    gap: 12,
  },
  emptyList: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: theme.COLORS.GRAY_300,
    borderRadius: 10,
    backgroundColor: theme.COLORS.GRAY_100,
  },
  emptyListText: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_400,
  },
});
