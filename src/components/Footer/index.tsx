import { StyleProp, View, ViewProps, ViewStyle } from "react-native";

import { styles } from "./styles";

import { useKeyboardVisible } from "@/hooks/useKeyboardVisible";

type Props = ViewProps & {
  containerStyle?: StyleProp<ViewStyle>;
};

export function Footer({ children, containerStyle }: Readonly<Props>) {
  const { isKeyboardVisible } = useKeyboardVisible();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: isKeyboardVisible ? 16 : 10 },
        containerStyle,
      ]}
    >
      {children}
    </View>
  );
}
