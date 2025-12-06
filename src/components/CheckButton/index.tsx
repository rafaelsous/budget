import { useState } from "react";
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
  const [selected, setSelected] = useState(false);

  return (
    <Pressable
      style={styles.container}
      onPress={() => setSelected(!selected)}
      hitSlop={16}
      {...rest}
    >
      <View style={[styles.checkbox, selected && styles.checked]}>
        {selected && <Icon name="check" size={16} color={theme.COLORS.WHITE} />}
      </View>

      {children}
      {!!label && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}
