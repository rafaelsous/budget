import { useNavigation } from "@react-navigation/native";
import { Text, View } from "react-native";

import { styles } from "./styles";

import { IconButton } from "../IconButton";

type Props = {
  title: string;
  contentRight?: React.ReactNode;
};

export function Header({ title, contentRight }: Readonly<Props>) {
  const { navigate, goBack, canGoBack } = useNavigation();

  return (
    <View style={styles.container}>
      <IconButton
        icon="chevron-left"
        accessibilityLabel="Voltar"
        onPress={() => (canGoBack() ? goBack() : navigate("home"))}
      />

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      {contentRight}
    </View>
  );
}
