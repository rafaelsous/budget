import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

import { styles as dynamicStyles } from "./styles";
import { Icon, IconName } from "../Icon";

export type ButtonVariant = "primary" | "secondary" | "danger";

type Props = TouchableOpacityProps & {
  title?: string;
  variant?: ButtonVariant;
  iconLeft?: {
    name: IconName;
  };
};

export function Button({
  title,
  variant = "primary",
  iconLeft,
  ...rest
}: Props) {
  const styles = dynamicStyles(variant);

  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.7} {...rest}>
      {iconLeft && <Icon name={iconLeft.name} color={styles.icon.color} />}
      {title && <Text style={styles.title}>{title}</Text>}
    </TouchableOpacity>
  );
}
