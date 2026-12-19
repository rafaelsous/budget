import theme from "@/theme";
import { StyleSheet } from "react-native";
import { ButtonVariant } from ".";

export const styles = (variant: ButtonVariant, isIconOnly: boolean) => {
  const colors = {
    primary: {
      backgroundColor: theme.COLORS.PURPLE_BASE,
      borderColor: theme.COLORS.PURPLE_BASE,
      textColor: theme.COLORS.WHITE,
    },
    secondary: {
      backgroundColor: theme.COLORS.WHITE,
      borderColor: theme.COLORS.BORDER_STRONG,
      textColor: theme.COLORS.PURPLE_BASE,
    },
    danger: {
      backgroundColor: theme.COLORS.RED_LIGHT,
      borderColor: theme.COLORS.RED_LIGHT,
      textColor: theme.COLORS.RED_DARK,
    },
  };

  const buttonType = colors[variant];

  return StyleSheet.create({
    container: {
      height: theme.CONTROL_HEIGHT,
      // Sem texto, o botão é um círculo perfeito: mesma largura e
      // altura do controle, sem respiro lateral empurrando o ícone.
      width: isIconOnly ? theme.CONTROL_HEIGHT : undefined,
      minWidth: isIconOnly ? theme.CONTROL_HEIGHT : theme.TOUCH_TARGET,
      paddingHorizontal: isIconOnly ? 0 : theme.SPACING.LG,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.SPACING.SM,
      backgroundColor: buttonType.backgroundColor,
      borderWidth: 1,
      borderColor: buttonType.borderColor,
      borderRadius: theme.RADIUS.PILL,
    },
    disabled: {
      opacity: 0.55,
    },
    icon: {
      color: buttonType.textColor,
    },
    title: {
      flexShrink: 1,
      fontFamily: theme.FONT_FAMILY.BOLD,
      fontSize: theme.FONT_SIZE.MD,
      lineHeight: 22,
      color: buttonType.textColor,
    },
  });
};
