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
      <Pressable
        style={styles.stepButton}
        onPress={onDecrement}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Diminuir quantidade"
      >
        <Icon
          name="minus"
          size={theme.ICON_SIZE.MD}
          color={theme.COLORS.PURPLE_BASE}
        />
      </Pressable>

      <Text style={styles.value}>{value}</Text>

      <Pressable
        style={styles.stepButton}
        onPress={onIncrement}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel="Aumentar quantidade"
      >
        <Icon
          name="plus"
          size={theme.ICON_SIZE.MD}
          color={theme.COLORS.PURPLE_BASE}
        />
      </Pressable>
    </View>
  );
}
