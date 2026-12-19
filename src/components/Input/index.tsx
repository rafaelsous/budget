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
  prefix?: string;
  suffix?: string;
  isTextArea?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
};

export function Input({
  iconLeft,
  prefix,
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
        isTextArea && styles.textareaContainer,
      ]}
    >
      {iconLeft && (
        <Icon
          name={iconLeft.name}
          size={theme.ICON_SIZE.MD}
          color={isFocused ? theme.COLORS.PURPLE_BASE : theme.COLORS.GRAY_600}
        />
      )}
      {prefix && (
        <Text
          style={[
            styles.prefix,
            isFocused && { color: theme.COLORS.PURPLE_BASE },
          ]}
        >
          {prefix}
        </Text>
      )}

      <TextInput
        style={[styles.input, isTextArea && styles.textarea]}
        placeholderTextColor={theme.COLORS.GRAY_400}
        onFocus={onFocus}
        onBlur={onBlur}
        keyboardType={
          prefix === "R$" || suffix === "%" ? "numeric" : rest.keyboardType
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
