import { useState } from "react";
import CurrencyInput from "react-native-currency-input";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";
import { View, TouchableOpacity, Text } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { BudgetService } from "@/storage/budgetsStorage";
import { useKeyboardVisible } from "@/hooks/useKeyboardVisible";

import { useModalContext } from "@/context/modal.context";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { Icon } from "../Icon";
import { Button } from "../Button";
import { Footer } from "../Footer";
import { QuantityButton } from "../QuantityButton";
import { BottomSheetInput } from "../BottomSheetInput";

type Props = {
  services: BudgetService[];
  onChangeServices: (services: BudgetService[]) => void;
};

export function NewService({ services, onChangeServices }: Readonly<Props>) {
  const [isFocused, setIsFocused] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(0);

  const { isKeyboardVisible } = useKeyboardVisible();

  const { openModal } = useModalContext();
  const { closeBottomSheet } = useBottomSheetContext();

  function handleIncrementQuantity() {
    setQuantity(quantity + 1);
  }

  function handleDecrementQuantity() {
    setQuantity(quantity > 1 ? quantity - 1 : 1);
  }

  function handleAddService() {
    if (title.trim().length === 0) {
      return openModal({
        type: "ERROR",
        message: "O título do serviço é obrigatório.",
      });
    }

    const serviceAlreadyExists = services.find(
      (service) => service.title.toLowerCase() === title.toLowerCase()
    );

    if (serviceAlreadyExists) {
      return openModal({
        type: "ERROR",
        message: "Já existe um serviço com esse título.",
      });
    }

    if (price <= 0) {
      return openModal({
        type: "ERROR",
        message: "O preço do serviço deve ser maior que zero.",
      });
    }

    const newService: BudgetService = {
      id: Math.random().toString(36).substring(2),
      title: title,
      description: description,
      price,
      quantity,
    };

    onChangeServices([...services, newService]);
    closeBottomSheet();
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Filtrar e ordenar</Text>

        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={16}
          onPress={closeBottomSheet}
        >
          <Icon name="multiply" color={theme.COLORS.GRAY_600} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <BottomSheetInput
          placeholder="Serviço prestado"
          onChangeText={setTitle}
          value={title}
        />

        <BottomSheetInput
          isTextArea
          placeholder="Descrição do serviço"
          onChangeText={setDescription}
          value={description}
        />

        <View style={styles.amountGroup}>
          <View style={[styles.inputContainer, isFocused && styles.focused]}>
            <CurrencyInput
              style={styles.input}
              value={price}
              prefix="R$ "
              delimiter="."
              separator=","
              precision={2}
              minValue={0}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onChangeValue={(value) => setPrice(value ?? 0)}
              renderTextInput={(props) => <BottomSheetTextInput {...props} />}
            />
          </View>

          <QuantityButton
            value={quantity}
            onIncrement={handleIncrementQuantity}
            onDecrement={handleDecrementQuantity}
          />
        </View>
      </View>

      <Footer containerStyle={isKeyboardVisible && { paddingBottom: 0 }}>
        <Button icon={{ name: "trash" }} variant="danger" onPress={() => {}} />

        <Button
          title="Salvar"
          icon={{ name: "check" }}
          onPress={handleAddService}
        />
      </Footer>
    </View>
  );
}
