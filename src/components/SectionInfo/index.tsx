import { Text, View, ViewProps } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { Icon, IconName } from "../Icon";

type Props = ViewProps & {
  icon: IconName;
  title: string;
  content: React.ReactNode;
  footer?: React.ReactNode;
};

export function SectionInfo({ icon, title, content, footer }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon
          name={icon}
          size={theme.ICON_SIZE.MD}
          color={theme.COLORS.PURPLE_BASE}
        />
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.content}>{content}</View>
      {footer && <View style={styles.footer}>{footer}</View>}
    </View>
  );
}
