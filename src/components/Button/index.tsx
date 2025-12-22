import {
  StyleProp,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";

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
  ...rest
}: Props) {
  const styles = dynamicStyles(variant);

  return (
    <TouchableOpacity
      style={[styles.container, containerStyle]}
      activeOpacity={0.7}
      {...rest}
    >
      {icon && !isIconRight && (
        <Icon name={icon.name} size={20} color={styles.icon.color} />
      )}

      {title && <Text style={styles.title}>{title}</Text>}

      {icon && isIconRight && (
        <Icon name={icon.name} color={styles.icon.color} />
      )}
    </TouchableOpacity>
  );
}
