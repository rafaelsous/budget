import {
  StyleProp,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";

import theme from "@/theme";
import { styles as dynamicStyles } from "./styles";
import { Icon, IconName } from "../Icon";

export type IconButtonVariant = "neutral" | "tinted";

type Props = Omit<TouchableOpacityProps, "accessibilityLabel"> & {
  icon: IconName;
  // Sem texto visível, o rótulo é o que o leitor de tela anuncia.
  accessibilityLabel: string;
  variant?: IconButtonVariant;
  containerStyle?: StyleProp<ViewStyle>;
};

export function IconButton({
  icon,
  accessibilityLabel,
  variant = "neutral",
  containerStyle,
  ...rest
}: Readonly<Props>) {
  const styles = dynamicStyles(variant);

  return (
    <TouchableOpacity
      style={[styles.container, containerStyle]}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      {...rest}
    >
      <Icon name={icon} size={theme.ICON_SIZE.MD} color={styles.icon.color} />
    </TouchableOpacity>
  );
}
