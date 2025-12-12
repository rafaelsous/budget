import { useEffect, useState } from "react";
import { Alert, Text, View } from "react-native";

import { styles } from "./styles";

import { BudgetStatus } from "@/utils/BudgetStatus";
import { numberToCurrency } from "@/utils/numberToCurrency";

import { BudgetService } from "@/storage/budgetsStorage";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Overlay } from "@/components/Overlay";
import { RadioButton } from "@/components/RadioButton";
import { SectionInfo } from "@/components/SectionInfo";
import { ServiceCard } from "@/components/ServiceCard";
import { StatusBadge } from "@/components/StatusBadge";
import { QuantityButton } from "@/components/QuantityButton";
import { ScreenWithFooter } from "@/components/ScreenWithFooter";

export function NewBudget() {
  const [status, setStatus] = useState(BudgetStatus.DRAFT);
  const [services, setServices] = useState<BudgetService[]>([]);
  const [serviceTitle, setServiceTitle] = useState("Design de interfaces 2");
  const [serviceDescription, setServiceDescription] = useState(
    "Criação de wireframes e protótipos para o novo app mobile"
  );
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(3847.5);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountValue, setDiscountValue] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [isOpenOverlay, setIsOpenOverlay] = useState(false);

  function handleCloseOverlay() {
    setIsOpenOverlay(false);
  }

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
    handleCloseOverlay();
  }

  useEffect(() => {
    const subtotalCalculated = services.reduce((acc, service) => {
      return acc + service.price * service.quantity;
    }, 0);

    setSubtotal(subtotalCalculated);
  }, [services]);

  useEffect(() => {
    const discountCalculated = (subtotal * discountPercent) / 100;
    setDiscountValue(discountCalculated);
  }, [discountPercent, subtotal]);

  return (
    <View style={styles.container}>
      <Header title="Orçamento" />

      <ScreenWithFooter
        footer={
          <Footer>
            <Button title="Cancelar" variant="secondary" />
            <Button title="Salvar" icon={{ name: "check" }} />
          </Footer>
        }
      >
        <View style={styles.content}>
          <SectionInfo
            icon="shop"
            title="Informações gerais"
            content={
              <>
                <Input placeholder="Título" />
                <Input placeholder="Cliente" />
              </>
            }
          />

          <SectionInfo
            icon="tag"
            title="Status"
            content={
              <View style={styles.statusSection}>
                {Object.values(BudgetStatus).map((item) => (
                  <View key={item} style={styles.statusItem}>
                    <RadioButton
                      selected={status === item}
                      onPress={() => setStatus(item)}
                    >
                      <StatusBadge status={item} />
                    </RadioButton>
                  </View>
                ))}
              </View>
            }
          />

          <SectionInfo
            icon="note-with-text"
            title="Serviços inclusos"
            content={
              <>
                {services.length > 0 ? (
                  services.map((service) => (
                    <ServiceCard key={service.id} data={service} />
                  ))
                ) : (
                  <View style={styles.emptyList}>
                    <Text style={styles.emptyListText}>
                      Nenhum serviço adicionado ainda.
                    </Text>
                  </View>
                )}

                <Button
                  title="Adicionar serviço"
                  variant="secondary"
                  icon={{ name: "plus" }}
                  onPress={() => setIsOpenOverlay(true)}
                />
              </>
            }
          />

          <SectionInfo
            icon="credit-card"
            title="Investimento"
            content={
              <>
                <View style={styles.investimentSection}>
                  <Text style={styles.label}>Subtotal</Text>

                  <View style={styles.subtotalGroup}>
                    <Text style={styles.totalItens}>
                      {services.length} itens
                    </Text>
                    <Text style={styles.subtotalCurrency}>
                      R${" "}
                      <Text style={styles.subtotalValue}>
                        {numberToCurrency(subtotal, true)}
                      </Text>
                    </Text>
                  </View>
                </View>

                <View style={styles.investimentSection}>
                  <View style={styles.discountGroup}>
                    <Text style={styles.label}>Desconto</Text>

                    <Input
                      suffix="%"
                      containerStyle={{
                        width: 80,
                        height: 40,
                        gap: 0,
                      }}
                      maxLength={2}
                      onChangeText={(value) =>
                        setDiscountPercent(Number(value))
                      }
                    />
                  </View>

                  {discountPercent > 0 && (
                    <Text style={styles.discountCurrency}>
                      - R${" "}
                      <Text style={styles.discountValue}>
                        {numberToCurrency(discountValue, true)}
                      </Text>
                    </Text>
                  )}
                </View>
              </>
            }
            footer={
              <View style={styles.investimentFooter}>
                <Text style={styles.footerLabel}>Valor total</Text>

                <View style={styles.totalGroup}>
                  {discountPercent > 0 && (
                    <Text style={styles.discountTotal}>
                      R$ {numberToCurrency(subtotal, true)}
                    </Text>
                  )}

                  <Text style={styles.totalCurrency}>
                    R${" "}
                    <Text style={styles.totalValue}>
                      {numberToCurrency(subtotal - discountValue, true)}
                    </Text>
                  </Text>
                </View>
              </View>
            }
          />
        </View>
      </ScreenWithFooter>

      <Overlay
        title="Serviço"
        visible={isOpenOverlay}
        onConfirm={() => {}}
        onCancel={handleCloseOverlay}
        content={
          <>
            <Input
              placeholder="Serviço prestado"
              onChangeText={setServiceTitle}
              value={serviceTitle}
            />

            <Input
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
          </>
        }
        footer={
          <Footer>
            <Button
              icon={{ name: "trash" }}
              variant="danger"
              onPress={() => {}}
            />

            <Button
              title="Salvar"
              icon={{ name: "check" }}
              onPress={handleAddService}
            />
          </Footer>
        }
      />
    </View>
  );
}
