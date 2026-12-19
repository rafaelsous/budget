import { Pressable, PressableProps, Text, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { Icon } from "../Icon";

type Props = PressableProps & {
  label?: string;
  children?: React.ReactNode;
  checked: boolean;
};

export function Checkbox({
  label,
  children,
  checked,
  ...rest
}: Readonly<Props>) {
  return (
    <Pressable
      style={styles.container}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      {...rest}
    >
      <View style={[styles.checkbox, checked && styles.checked]}>
        {checked && (
          <Icon
            name="check"
            size={theme.ICON_SIZE.SM}
            color={theme.COLORS.WHITE}
          />
        )}
      </View>

      {children}
      {!!label && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}
