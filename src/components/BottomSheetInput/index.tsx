import { useState } from "react";
import { View } from "react-native";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";

import { styles } from "./styles";
import { BottomSheetTextInputProps } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetTextInput";

type Props = BottomSheetTextInputProps & {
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
      ]}
    >
      <BottomSheetTextInput
        style={[styles.input, isTextArea && styles.textarea]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        multiline={isTextArea}
        numberOfLines={isTextArea ? 4 : 1}
        textAlignVertical={isTextArea ? "top" : "center"}
        {...rest}
      />
    </View>
  );
}
