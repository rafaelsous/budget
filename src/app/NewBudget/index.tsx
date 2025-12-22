import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { BudgetStatus } from "@/utils/BudgetStatus";
import { numberToCurrency } from "@/utils/numberToCurrency";

import { useModalContext } from "@/context/modal.context";
import { useBudgetContext } from "@/context/budget.context";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { BudgetStorage } from "@/storage/budgetsStorage";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewService } from "@/components/NewService";
import { RadioButton } from "@/components/RadioButton";
import { SectionInfo } from "@/components/SectionInfo";
import { ServiceCard } from "@/components/ServiceCard";
import { StatusBadge } from "@/components/StatusBadge";
import { ScreenWithFooter } from "@/components/ScreenWithFooter";

export function NewBudget() {
  const [budget, setBudget] = useState<BudgetStorage>({
    id: Math.random().toString(36).substring(2),
    title: "",
    customer: "",
    status: BudgetStatus.DRAFT,
    services: [],
    discountPercent: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  const [discountValue, setDiscountValue] = useState(0);
  const [subtotal, setSubtotal] = useState(0);

  const { goBack } = useNavigation();

  const { createBudget } = useBudgetContext();
  const { openBottomSheet } = useBottomSheetContext();
  const { openModal } = useModalContext();

  function setBudgetData(key: keyof BudgetStorage, value: any) {
    setBudget((prevState) => ({
      ...prevState,
      [key]: value,
    }));
  }

  async function handleAddBudget() {
    try {
      if (budget.title.trim().length === 0) {
        return openModal({
          type: "ERROR",
          message: "Informe o título do orçamento.",
        });
      }

      if (budget.customer.trim().length === 0) {
        return openModal({
          type: "ERROR",
          message: "Informe o cliente para o orçamento.",
        });
      }

      if (budget.services.length === 0) {
        return openModal({
          type: "ERROR",
          message: "Adicione pelo menos um serviço ao orçamento.",
        });
      }

      if (budget.discountPercent! < 0 || budget.discountPercent! > 100) {
        return openModal({
          type: "ERROR",
          message: "O desconto deve estar entre 0% e 100%.",
        });
      }

      await createBudget(budget);

      openModal({
        type: "SUCCESS",
        message: "Orçamento cadastrado com sucesso",
      });

      goBack();
    } catch (error) {
      console.log(error);
      openModal({
        type: "ERROR",
        message: "Não foi possível cadastrar novo orçamento.",
      });
    }
  }

  useEffect(() => {
    const subtotalCalculated = budget.services.reduce((acc, service) => {
      return acc + service.price * service.quantity;
    }, 0);

    setSubtotal(subtotalCalculated);
  }, [budget.services]);

  useEffect(() => {
    const discountCalculated = (subtotal * budget.discountPercent!) / 100;
    setDiscountValue(discountCalculated);
  }, [budget.discountPercent, subtotal]);

  return (
    <View style={styles.container}>
      <Header title="Orçamento" />

      <ScreenWithFooter
        footer={
          <Footer>
            <Button title="Cancelar" variant="secondary" onPress={goBack} />

            <Button
              title="Salvar"
              icon={{ name: "check" }}
              onPress={handleAddBudget}
            />
          </Footer>
        }
      >
        <View style={styles.content}>
          <SectionInfo
            icon="shop"
            title="Informações gerais"
            content={
              <>
                <Input
                  placeholder="Título"
                  onChangeText={(value) => setBudgetData("title", value)}
                />

                <Input
                  placeholder="Cliente"
                  onChangeText={(value) => setBudgetData("customer", value)}
                />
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
                      selected={budget.status === item}
                      onPress={() => setBudgetData("status", item)}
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
                {budget.services.length > 0 ? (
                  budget.services.map((service) => (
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
                  onPress={() =>
                    openBottomSheet(
                      <NewService
                        services={budget.services}
                        onChangeServices={(services) =>
                          setBudgetData("services", services)
                        }
                      />
                    )
                  }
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
                      {budget.services.length} itens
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
                        setBudgetData("discountPercent", Number(value))
                      }
                    />
                  </View>

                  {budget.discountPercent! > 0 && (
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
                  {budget.discountPercent! > 0 && (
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
    </View>
  );
}
