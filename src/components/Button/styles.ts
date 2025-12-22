import theme from "@/theme";
import { StyleSheet } from "react-native";
import { ButtonVariant } from ".";

export const styles = (variant: ButtonVariant) => {
  const colors = {
    primary: {
      backgroundColor: theme.COLORS.PURPLE_BASE,
      borderColor: theme.COLORS.PURPLE_BASE,
      textColor: theme.COLORS.WHITE,
    },
    secondary: {
      backgroundColor: theme.COLORS.GRAY_100,
      borderColor: theme.COLORS.GRAY_300,
      textColor: theme.COLORS.PURPLE_BASE,
    },
    danger: {
      backgroundColor: theme.COLORS.RED_LIGHT,
      borderColor: theme.COLORS.GRAY_300,
      textColor: theme.COLORS.RED_DARK,
    },
  };

  const buttonType = colors[variant];

  return StyleSheet.create({
    container: {
      height: 56,
      paddingVertical: 12,
      paddingHorizontal: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: buttonType.backgroundColor,
      borderWidth: 1,
      borderColor: buttonType.borderColor,
      borderRadius: 999,
    },
    icon: {
      color: buttonType.textColor,
    },
    title: {
      fontFamily: theme.FONT_FAMILY.BOLD,
      fontSize: theme.FONT_SIZE.SM,
      color: buttonType.textColor,
    },
  });
};
