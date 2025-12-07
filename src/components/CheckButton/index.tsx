import { Pressable, PressableProps, Text, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { Icon } from "../Icon";

type Props = PressableProps & {
  label?: string;
  children?: React.ReactNode;
  checked: boolean;
};

export function CheckButton({
  label,
  children,
  checked,
  ...rest
}: Readonly<Props>) {
  return (
    <Pressable style={styles.container} hitSlop={16} {...rest}>
      <View style={[styles.checkbox, checked && styles.checked]}>
        {checked && <Icon name="check" size={16} color={theme.COLORS.WHITE} />}
      </View>

      {children}
      {!!label && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}
