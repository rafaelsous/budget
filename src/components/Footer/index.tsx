import { View, ViewProps } from "react-native";

import { styles } from "./styles";

export function Footer({ children }: Readonly<ViewProps>) {
  return <View style={styles.container}>{children}</View>;
}
