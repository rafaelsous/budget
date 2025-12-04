import { useState } from "react";
import {
  LayoutAnimation,
  StyleProp,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { Icon, IconName } from "../Icon";

type Props = TextInputProps & {
  iconLeft?: {
    name: IconName;
  };
  suffix?: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export function Input({
  iconLeft,
  containerStyle,
  suffix,
  ...rest
}: Readonly<Props>) {
  const [isFocused, setIsFocused] = useState(false);

  function onFocus() {
    LayoutAnimation.easeInEaseOut();
    setIsFocused(true);
  }

  function onBlur() {
    LayoutAnimation.easeInEaseOut();
    setIsFocused(false);
  }

  return (
    <View
      style={[styles.container, isFocused && styles.focused, containerStyle]}
    >
      {iconLeft && (
        <Icon
          name={iconLeft.name}
          size={20}
          color={isFocused ? theme.COLORS.PURPLE_BASE : theme.COLORS.GRAY_600}
        />
      )}
      <TextInput
        style={styles.input}
        placeholderTextColor={theme.COLORS.GRAY_500}
        onFocus={onFocus}
        onBlur={onBlur}
        keyboardType={suffix === "%" ? "numeric" : rest.keyboardType}
        {...rest}
      />
      {suffix && (
        <Text
          style={[
            styles.suffix,
            isFocused && { color: theme.COLORS.PURPLE_BASE },
          ]}
        >
          {suffix}
        </Text>
      )}
    </View>
  );
}
