import { useState } from "react";
import { View, Alert, TouchableOpacity, Text } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { BudgetService } from "@/storage/budgetsStorage";

import { useKeyboardVisible } from "@/hooks/useKeyboardVisible";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { Icon } from "../Icon";
import { Input } from "../Input";
import { Button } from "../Button";
import { Footer } from "../Footer";
import { QuantityButton } from "../QuantityButton";
import { BottomSheetInput } from "../BottomSheetInput";

export function NewService() {
  const [services, setServices] = useState<BudgetService[]>([]);
  const [serviceTitle, setServiceTitle] = useState("Design de interfaces 2");
  const [serviceDescription, setServiceDescription] = useState(
    "Criação de wireframes e protótipos para o novo app mobile"
  );
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(3847.5);
  const { closeBottomSheet } = useBottomSheetContext();
  const { isKeyboardVisible } = useKeyboardVisible();

  function handleIncrementQuantity() {
    setQuantity(quantity + 1);
  }

  function handleDecrementQuantity() {
    setQuantity(quantity > 1 ? quantity - 1 : 1);
  }

  function handleAddService() {
    if (serviceTitle.trim().length === 0) {
      return Alert.alert("Erro", "O título do serviço é obrigatório.");
    }

    const serviceAlreadyExists = services.find(
      (service) => service.title.toLowerCase() === serviceTitle.toLowerCase()
    );

    if (serviceAlreadyExists) {
      return Alert.alert("Erro", "Já existe um serviço com esse título.");
    }

    if (price <= 0) {
      return Alert.alert("Erro", "O preço do serviço deve ser maior que zero.");
    }

    const newService: BudgetService = {
      id: Math.random().toString(36).substring(2),
      title: serviceTitle,
      description: serviceDescription,
      price,
      quantity,
    };

    setServices([...services, newService]);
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
          onChangeText={setServiceTitle}
          value={serviceTitle}
        />

        <BottomSheetInput
          isTextArea
          placeholder="Descrição do serviço"
          onChangeText={setServiceDescription}
          value={serviceDescription}
        />

        <View style={styles.amountGroup}>
          <Input
            placeholder="0,00"
            prefix="R$"
            containerStyle={{ flex: 1 }}
            onChangeText={(value) => setPrice(Number(value))}
            value={price.toString()}
          />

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
