import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import { styles } from "./styles";

import { BudgetStatus } from "@/utils/BudgetStatus";
import { numberToCurrency } from "@/utils/numberToCurrency";

import { useModalContext } from "@/context/modal.context";
import { useBudgetContext } from "@/context/budget.context";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { QuoteDoc } from "@/storage/budgetsStorage";

import { Input } from "@/components/Input";
import { Loading } from "@/components/Loading";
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
  const [budget, setBudget] = useState<QuoteDoc>({
    id: Math.random().toString(36).substring(2),
    title: "",
    client: "",
    status: BudgetStatus.DRAFT,
    items: [],
    discountPct: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  const [discountValue, setDiscountValue] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingBudget, setIsLoadingBudget] = useState(false);
  const [subtotal, setSubtotal] = useState(0);
  const totalItems = budget.items.reduce((total, item) => total + item.qty, 0);

  const { goBack } = useNavigation();

  const { createBudget, updateBudget, findBudgetById } = useBudgetContext();
  const { openBottomSheet } = useBottomSheetContext();
  const { openModal } = useModalContext();
  const { params } = useRoute();
  const editingId = (params as { id?: string } | undefined)?.id;
  const isEditing = Boolean(editingId);

  function setBudgetData<K extends keyof QuoteDoc>(key: K, value: QuoteDoc[K]) {
    setBudget((prevState) => ({
      ...prevState,
      [key]: value,
    }));
  }

  async function handleAddBudget() {
    if (isSaving || isLoadingBudget) return;

    try {
      if (budget.title.trim().length === 0) {
        return openModal({
          type: "ERROR",
          message: "Informe o título do orçamento.",
        });
      }

      if (budget.client.trim().length === 0) {
        return openModal({
          type: "ERROR",
          message: "Informe o cliente para o orçamento.",
        });
      }

      if (budget.items.length === 0) {
        return openModal({
          type: "ERROR",
          message: "Adicione pelo menos um serviço ao orçamento.",
        });
      }

      if ((budget.discountPct ?? 0) < 0 || (budget.discountPct ?? 0) > 100) {
        return openModal({
          type: "ERROR",
          message: "O desconto deve estar entre 0% e 100%.",
        });
      }

      setIsSaving(true);

      const data = {
        ...budget,
        title: budget.title.trim(),
        client: budget.client.trim(),
      };

      if (isEditing) {
        await updateBudget({ ...data, updatedAt: new Date() });
      } else {
        await createBudget(data);
      }

      goBack();
      openModal({
        type: "SUCCESS",
        message: isEditing
          ? "Orçamento atualizado com sucesso"
          : "Orçamento cadastrado com sucesso",
      });
    } catch (error) {
      console.log(error);
      openModal({
        type: "ERROR",
        message: isEditing
          ? "Não foi possível atualizar o orçamento."
          : "Não foi possível cadastrar novo orçamento.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    if (!editingId) return;

    setIsLoadingBudget(true);

    findBudgetById(editingId)
      .then(
        ({
          subtotal: _subtotal,
          discount: _discount,
          total: _total,
          ...data
        }) => setBudget(data),
      )
      .catch((error) => {
        console.log(error);
        openModal({
          type: "ERROR",
          message: "Não foi possível carregar o orçamento para edição.",
        });
        // Sem carregar, salvar criaria/atualizaria o orcamento errado.
        goBack();
      })
      .finally(() => setIsLoadingBudget(false));
  }, [editingId, findBudgetById, goBack, openModal]);

  useEffect(() => {
    const subtotalCalculated = budget.items.reduce((acc, service) => {
      return acc + service.price * service.qty;
    }, 0);

    setSubtotal(subtotalCalculated);
  }, [budget.items]);

  useEffect(() => {
    const discountCalculated = (subtotal * (budget.discountPct ?? 0)) / 100;
    setDiscountValue(discountCalculated);
  }, [budget.discountPct, subtotal]);

  if (isLoadingBudget) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <Header title={isEditing ? "Editar orçamento" : "Orçamento"} />

      <ScreenWithFooter
        footer={
          <Footer>
            <Button
              title="Cancelar"
              variant="secondary"
              containerStyle={{ flex: 1 }}
              onPress={goBack}
            />

            <Button
              title="Salvar"
              icon={{ name: "check" }}
              containerStyle={{ flex: 1 }}
              disabled={isSaving}
              onPress={() => void handleAddBudget()}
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
                  value={budget.title}
                  onChangeText={(value) => setBudgetData("title", value)}
                />

                <Input
                  placeholder="Cliente"
                  value={budget.client}
                  onChangeText={(value) => setBudgetData("client", value)}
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
                {budget.items.length > 0 ? (
                  budget.items.map((service) => (
                    <ServiceCard
                      key={service.id}
                      data={service}
                      onEdit={() =>
                        openBottomSheet(
                          <NewService
                            services={budget.items}
                            editingService={service}
                            onChangeServices={(services) =>
                              setBudgetData("items", services)
                            }
                          />,
                        )
                      }
                    />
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
                        services={budget.items}
                        onChangeServices={(services) =>
                          setBudgetData("items", services)
                        }
                      />,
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
                      {totalItems} {totalItems === 1 ? "item" : "itens"}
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
                        width: 92,
                        height: 48,
                        paddingHorizontal: 16,
                        gap: 4,
                      }}
                      maxLength={3}
                      keyboardType="numeric"
                      placeholder="0"
                      value={
                        budget.discountPct
                          ? String(budget.discountPct)
                          : ""
                      }
                      onChangeText={(value) =>
                        setBudgetData(
                          "discountPct",
                          Number(value.replace(/\D/g, "")) || 0,
                        )
                      }
                    />
                  </View>

                  {(budget.discountPct ?? 0) > 0 && (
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
                  {(budget.discountPct ?? 0) > 0 && (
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
