import theme from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject, // 🟢 cobre status bar + gesture area
    // justifyContent: "center",
    // alignItems: "center",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject, // 🟢 garante cobertura total
    backgroundColor: "rgba(0,0,0,0.2)",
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

  dialog: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    zIndex: 10,
  },
  title: {
    fontFamily: theme.FONT_FAMILY.BOLD,
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_700,
  },
  content: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 20,
  },
  footer: {
    paddingBottom: 20,
  },
});
