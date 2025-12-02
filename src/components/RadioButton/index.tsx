import { Pressable, Text, View } from "react-native";

import { styles } from "./styles";

type Props = {
  label?: string;
  children?: React.ReactNode;
  selected: boolean;
  onPress: () => void;
};

export function RadioButton({
  label,
  children,
  selected,
  onPress,
}: Readonly<Props>) {
  return (
    <Pressable style={styles.container} onPress={onPress} hitSlop={16}>
      <View style={[styles.radio, selected && styles.radioSelected]} />

      {children}
      {!!label && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}
