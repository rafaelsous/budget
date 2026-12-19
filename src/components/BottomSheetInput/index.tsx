import { useState } from "react";
import { TextInput, TextInputProps, View } from "react-native";

import { styles } from "./styles";
import theme from "@/theme";

type Props = TextInputProps & {
  isTextArea?: boolean;
};

export function BottomSheetInput({
  isTextArea = false,
  ...rest
}: Readonly<Props>) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.inputContainer,
        isFocused && styles.focused,
        isTextArea && styles.textarea,
        isTextArea && styles.textareaContainer,
      ]}
    >
      <TextInput
        style={[styles.input, isTextArea && styles.textarea]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        multiline={isTextArea}
        numberOfLines={isTextArea ? 4 : 1}
        textAlignVertical={isTextArea ? "top" : "center"}
        placeholderTextColor={theme.COLORS.GRAY_400}
        {...rest}
      />
    </View>
  );
}
