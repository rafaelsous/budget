import { Text, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { Icon, IconName } from "../Icon";

type Props = {
  icon: IconName;
  title: string;
  children?: React.ReactNode;
};

export function SectionInfo({ icon, title, children }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon name={icon} size={16} color={theme.COLORS.PURPLE_BASE} />
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.content}>{children}</View>
    </View>
  );
}
