import theme from "@/theme";
import { StyleSheet } from "react-native";
import { IconButtonVariant } from ".";

export const styles = (variant: IconButtonVariant) => {
  const colors = {
    neutral: {
      backgroundColor: theme.COLORS.GRAY_100,
      borderColor: theme.COLORS.BORDER,
      iconColor: theme.COLORS.GRAY_600,
    },
    tinted: {
      backgroundColor: theme.COLORS.PURPLE_LIGHT,
      borderColor: theme.COLORS.PURPLE_LIGHT,
      iconColor: theme.COLORS.PURPLE_BASE,
    },
  };

  const buttonType = colors[variant];

  return StyleSheet.create({
    container: {
      // Botão sem texto: círculo de 48x48, o alvo de toque mínimo.
      width: theme.TOUCH_TARGET,
      height: theme.TOUCH_TARGET,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: buttonType.backgroundColor,
      borderWidth: 1,
      borderColor: buttonType.borderColor,
      borderRadius: theme.RADIUS.PILL,
    },
    icon: {
      color: buttonType.iconColor,
    },
  });
};
