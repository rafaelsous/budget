import { Modal, Text, TouchableWithoutFeedback, View } from "react-native";

import { useKeyboardOffset } from "@/hooks/useKeyboardOffset";

import { styles } from "./styles";

import { IconButton } from "../IconButton";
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
  const keyboardOffset = useKeyboardOffset();

  return (
    <View style={styles.container}>
      <Modal
        animationType="fade"
        transparent
        visible={showModal}
        onRequestClose={onCancel}
      >
        <TouchableWithoutFeedback onPress={onCancel}>
          <View style={[styles.backdrop, { paddingBottom: keyboardOffset }]}>
            <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
              <View style={styles.content}>
                <View style={styles.header}>
                  <Text style={styles.title}>{title}</Text>

                  <IconButton
                    icon="multiply"
                    accessibilityLabel="Fechar"
                    onPress={onCancel}
                  />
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
