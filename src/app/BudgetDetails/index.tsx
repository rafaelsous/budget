import { View } from "react-native";
import { useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import { styles } from "./styles";

import { BudgetResponse } from "@/storage/budgetsStorage";

import { useBudgetContext } from "@/context/budget.context";

import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Loading } from "@/components/Loading";
import { StatusBadge } from "@/components/StatusBadge";
import { ServiceListCard } from "@/components/ServiceListCard";
import { ScreenWithFooter } from "@/components/ScreenWithFooter";
import { useModalContext } from "@/context/modal.context";

export function BudgetDetails() {
  const [isLoading, setIsLoading] = useState(false);
  const [budget, setBudget] = useState<BudgetResponse | null>(null);

  const { navigate } = useNavigation();
  const { params } = useRoute();
  const { id } = params as { id: string };

  const { openModal } = useModalContext();
  const { findBudgetById, removeBudget } = useBudgetContext();

  async function getDetails() {
    try {
      setIsLoading(true);

      const data = await findBudgetById(id);
      setBudget(data);
    } catch (error) {
      console.log(error);
      openModal({
        type: "ERROR",
        message: "Não foi possível carregar os detalhes do orçamento.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRemove() {
    try {
      setIsLoading(true);

      await removeBudget(id);

      openModal({
        type: "SUCCESS",
        message: "Orçamento removido com sucesso.",
      });

      navigate("home");
    } catch (error) {
      console.log(error);
      openModal({
        type: "ERROR",
        message: "Não foi possível cadastrar novo orçamento.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function handleOpenConfirmModal() {
    openModal({
      type: "CONFIRM",
      title: "Remover orçamento?",
      message: `Deseja realmente remover o orçamento? \nEsta ação não pode ser desfeita.`,
      onConfirm: handleRemove,
    });
  }

  useEffect(() => {
    getDetails();
  }, []);

  if (isLoading || !budget) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <Header
        title={`Orçamento #${id}`}
        contentRight={<StatusBadge status={budget.status} />}
      />

      <ScreenWithFooter
        footer={
          <Footer>
            <View style={{ flex: 1, flexDirection: "row", gap: 8 }}>
              <Button
                icon={{ name: "trash" }}
                variant="danger"
                onPress={handleOpenConfirmModal}
              />

              <Button icon={{ name: "copy" }} variant="secondary" />

              <Button icon={{ name: "edit-pen" }} variant="secondary" />
            </View>

            <Button
              title="Compartilhar"
              icon={{ name: "direction-up-right" }}
            />
          </Footer>
        }
      >
        <ServiceListCard data={budget} />
      </ScreenWithFooter>
    </View>
  );
}
