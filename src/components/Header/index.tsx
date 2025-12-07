import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";

import { styles } from "./styles";

import { Icon } from "../Icon";

type Props = {
  title: string;
  contentRight?: React.ReactNode;
};

export function Header({ title, contentRight }: Readonly<Props>) {
  const { navigate } = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.7}
        hitSlop={16}
        onPress={() => navigate("home")}
      >
        <Icon name="chevron-left" />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      {contentRight}
    </View>
  );
}
