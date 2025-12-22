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
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  content: {
    width: "90%",
    height: 260,
    backgroundColor: theme.COLORS.WHITE,
    borderRadius: 10,
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.GRAY_300,
  },
  title: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_500,
  },
  body: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    flex: 1,
  },
  message: {
    fontFamily: theme.FONT_FAMILY.REGULAR,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_500,
    lineHeight: 28,
    textAlign: "center",
  },
  footer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: theme.COLORS.GRAY_300,
  },
});
