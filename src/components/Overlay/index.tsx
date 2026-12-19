import { Modal, View, Text, TouchableWithoutFeedback } from "react-native";

import { styles } from "./styles";
import { IconButton } from "../IconButton";

type Props = {
  visible: boolean;
  title: string;
  content?: React.ReactNode;
  footer?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  showActionButtons?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function Overlay({
  visible,
  title,
  content,
  footer,
  onConfirm,
  onCancel,
}: Readonly<Props>) {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onCancel}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <TouchableWithoutFeedback onPress={onCancel}>
          <View style={styles.overlay} />
        </TouchableWithoutFeedback>

        <View style={styles.dialog}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>

            <IconButton
              icon="multiply"
              accessibilityLabel="Fechar"
              onPress={onCancel}
            />
          </View>

          <View style={styles.content}>{content}</View>
          <View style={styles.footer}>{footer}</View>
        </View>
      </View>
    </Modal>
  );
}
