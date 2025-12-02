import { useState } from "react";
import { LayoutAnimation, TextInput, TextInputProps, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { Icon, IconName } from "../Icon";

type Props = TextInputProps & {
  iconLeft?: {
    name: IconName;
  };
};

export function Input({ iconLeft, ...rest }: Readonly<Props>) {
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
    <View style={[styles.container, isFocused && styles.focused]}>
      {iconLeft && (
        <Icon
          name={iconLeft.name}
          color={isFocused ? theme.COLORS.PURPLE_BASE : theme.COLORS.GRAY_600}
        />
      )}
      <TextInput
        style={styles.input}
        placeholderTextColor={theme.COLORS.GRAY_500}
        onFocus={onFocus}
        onBlur={onBlur}
        {...rest}
      />
    </View>
  );
}
