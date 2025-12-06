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
  preffix?: string;
  suffix?: string;
  isTextArea?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
};

export function Input({
  iconLeft,
  preffix,
  suffix,
  isTextArea = false,
  containerStyle,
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
      style={[
        styles.container,
        isFocused && styles.focused,
        containerStyle,
        isTextArea && styles.textarea,
      ]}
    >
      {iconLeft && (
        <Icon
          name={iconLeft.name}
          size={20}
          color={isFocused ? theme.COLORS.PURPLE_BASE : theme.COLORS.GRAY_600}
        />
      )}
      {preffix && (
        <Text
          style={[
            styles.preffix,
            isFocused && { color: theme.COLORS.PURPLE_BASE },
          ]}
        >
          {preffix}
        </Text>
      )}

      <TextInput
        style={[styles.input, isTextArea && styles.textarea]}
        placeholderTextColor={theme.COLORS.GRAY_500}
        onFocus={onFocus}
        onBlur={onBlur}
        keyboardType={
          preffix === "R$" || suffix === "%" ? "numeric" : rest.keyboardType
        }
        multiline={isTextArea}
        numberOfLines={isTextArea ? 4 : 1}
        textAlignVertical={isTextArea ? "top" : "center"}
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
