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

type Props = {
  showModal: boolean;
  hideModal: () => void;
};

export function DeletionModal({ showModal, hideModal }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <Modal
        animationType="fade"
        transparent
        visible={showModal}
        onRequestClose={hideModal}
      >
        <TouchableWithoutFeedback onPress={hideModal}>
          <View style={styles.backdrop}>
            <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
              <View style={styles.content}>
                <View style={styles.header}>
                  <Text style={styles.title}>Remover Orçamento?</Text>

                  <TouchableOpacity
                    activeOpacity={0.7}
                    hitSlop={16}
                    onPress={hideModal}
                  >
                    <Icon
                      name="multiply"
                      size={20}
                      color={theme.COLORS.GRAY_500}
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.body}>
                  <Text style={styles.message}>
                    Deseja realmente remover o orçamento? {"\n"}Esta ação não
                    pode ser desfeita.
                  </Text>
                </View>

                <View style={styles.footer}>
                  <Button
                    title="Cancelar"
                    variant="secondary"
                    containerStyle={{ flex: 1 }}
                    onPress={hideModal}
                  />

                  <Button
                    title="Confirmar"
                    variant="danger"
                    containerStyle={{
                      flex: 1,
                    }}
                    onPress={() => {}}
                  />
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}
