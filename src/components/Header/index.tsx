import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";

import { styles } from "./styles";

import { Icon } from "../Icon";

type Props = {
  title: string;
};

export function Header({ title }: Readonly<Props>) {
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
    </View>
  );
}
