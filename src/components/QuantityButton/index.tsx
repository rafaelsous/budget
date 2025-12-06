import { Pressable, Text, View } from "react-native";

import { styles } from "./styles";

import { Icon } from "../Icon";
import theme from "@/theme";

type Props = {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
};

export function QuantityButton({
  value,
  onIncrement,
  onDecrement,
}: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onDecrement} hitSlop={16}>
        <Icon name="minus" size={20} color={theme.COLORS.PURPLE_BASE} />
      </Pressable>

      <Text style={styles.value}>{value}</Text>

      <Pressable onPress={onIncrement} hitSlop={16}>
        <Icon name="plus" size={20} color={theme.COLORS.PURPLE_BASE} />
      </Pressable>
    </View>
  );
}
