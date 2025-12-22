import {
  Modal,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { Icon } from "../Icon";
import { Button } from "../Button";

type ModalType = "ERROR" | "SUCCESS" | "CONFIRM";

type Props = {
  type?: ModalType;
  title?: string;
  message: string;
  buttonTitle?: string;
  showModal: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function DialogModal({
  type = "SUCCESS",
  title = type === "SUCCESS" ? "Sucesso" : "Erro",
  message,
  buttonTitle = "Ok",
  showModal,
  onConfirm,
  onCancel,
}: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <Modal
        animationType="fade"
        transparent
        visible={showModal}
        onRequestClose={onCancel}
      >
        <TouchableWithoutFeedback onPress={onCancel}>
          <View style={styles.backdrop}>
            <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
              <View style={styles.content}>
                <View style={styles.header}>
                  <Text style={styles.title}>{title}</Text>

                  <TouchableOpacity
                    activeOpacity={0.7}
                    hitSlop={16}
                    onPress={onCancel}
                  >
                    <Icon
                      name="multiply"
                      size={20}
                      color={theme.COLORS.GRAY_500}
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.body}>
                  <Text style={styles.message}>{message}</Text>
                </View>

                <View style={styles.footer}>
                  {type === "CONFIRM" ? (
                    <>
                      <Button
                        title="Cancelar"
                        variant="secondary"
                        containerStyle={{
                          flex: 1,
                        }}
                        onPress={onCancel}
                      />

                      <Button
                        title="Confirmar"
                        variant="danger"
                        containerStyle={{
                          flex: 1,
                        }}
                        onPress={onConfirm}
                      />
                    </>
                  ) : (
                    <Button
                      title={buttonTitle}
                      variant="secondary"
                      containerStyle={{
                        flex: 1,
                      }}
                      onPress={onCancel}
                    />
                  )}
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}
