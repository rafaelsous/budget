import {
  StyleProp,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";

import theme from "@/theme";
import { styles as dynamicStyles } from "./styles";
import { Icon, IconName } from "../Icon";

export type ButtonVariant = "primary" | "secondary" | "danger";

type Props = TouchableOpacityProps & {
  title?: string;
  variant?: ButtonVariant;
  icon?: {
    name: IconName;
  };
  isIconRight?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
};

export function Button({
  title,
  variant = "primary",
  icon,
  isIconRight = false,
  containerStyle,
  disabled,
  accessibilityLabel,
  ...rest
}: Props) {
  const isIconOnly = !title && !!icon;
  const styles = dynamicStyles(variant, isIconOnly);

  return (
    <TouchableOpacity
      style={[styles.container, disabled && styles.disabled, containerStyle]}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      {...rest}
    >
      {icon && !isIconRight && (
        <Icon
          name={icon.name}
          size={theme.ICON_SIZE.MD}
          color={styles.icon.color}
        />
      )}

      {title && (
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      )}

      {icon && isIconRight && (
        <Icon
          name={icon.name}
          size={theme.ICON_SIZE.MD}
          color={styles.icon.color}
        />
      )}
    </TouchableOpacity>
  );
}
