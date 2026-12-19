import { useState } from "react";
import CurrencyInput from "react-native-currency-input";
import { View, Text, TextInput } from "react-native";

import { styles } from "./styles";

import { Item } from "@/storage/budgetsStorage";
import { useKeyboardVisible } from "@/hooks/useKeyboardVisible";

import { useModalContext } from "@/context/modal.context";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { IconButton } from "../IconButton";
import { Button } from "../Button";
import { Footer } from "../Footer";
import { QuantityButton } from "../QuantityButton";
import { BottomSheetInput } from "../BottomSheetInput";

type Props = {
  services: Item[];
  onChangeServices: (services: Item[]) => void;
  editingService?: Item;
};

export function NewService({
  services,
  onChangeServices,
  editingService,
}: Readonly<Props>) {
  const [isFocused, setIsFocused] = useState(false);
  const [title, setTitle] = useState(() => {
    const full = editingService?.description ?? "";
    const index = full.indexOf(" — ");
    return index >= 0 ? full.slice(0, index) : full;
  });
  const [description, setDescription] = useState(() => {
    const full = editingService?.description ?? "";
    const index = full.indexOf(" — ");
    return index >= 0 ? full.slice(index + 3) : "";
  });
  const [quantity, setQuantity] = useState(() => editingService?.qty ?? 1);
  const [price, setPrice] = useState(() => editingService?.price ?? 0);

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
      (service) =>
        service.id !== editingService?.id &&
        service.description.split(" — ")[0].trim().toLowerCase() ===
          title.trim().toLowerCase(),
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

    const newService: Item = {
      id: editingService?.id ?? Math.random().toString(36).substring(2),
      description: description.trim()
        ? `${title.trim()} — ${description.trim()}`
        : title.trim(),
      price,
      qty: quantity,
    };

    onChangeServices(
      editingService
        ? services.map((service) =>
            service.id === editingService.id ? newService : service,
          )
        : [...services, newService],
    );
    closeBottomSheet();
  }

  function handleRemoveService() {
    if (!editingService) return;

    onChangeServices(
      services.filter((service) => service.id !== editingService.id),
    );
    closeBottomSheet();
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>Serviço</Text>
          <Text style={styles.subtitle}>
            {editingService
              ? "Edite o serviço do orçamento"
              : "Adicione um novo serviço ao orçamento"}
          </Text>
        </View>
        <IconButton
          icon="multiply"
          accessibilityLabel="Fechar"
          onPress={closeBottomSheet}
        />
      </View>

      <View style={styles.content}>
        <BottomSheetInput
          placeholder="Nome"
          onChangeText={setTitle}
          value={title}
        />

        <BottomSheetInput
          isTextArea
          placeholder="Descrição"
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
              renderTextInput={(props) => <TextInput {...props} />}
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
        {editingService && (
          <Button
            icon={{ name: "trash" }}
            variant="danger"
            accessibilityLabel="Excluir serviço"
            onPress={handleRemoveService}
          />
        )}

        <Button
          title="Salvar"
          icon={{ name: "check" }}
          containerStyle={{ flex: 1 }}
          onPress={handleAddService}
        />
      </Footer>
    </View>
  );
}
