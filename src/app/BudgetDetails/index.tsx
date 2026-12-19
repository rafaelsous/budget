import { Share, View } from "react-native";
import { useCallback, useRef, useState } from "react";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import { styles } from "./styles";

import { BudgetResponse } from "@/storage/budgetsStorage";

import { BudgetStatusDescription } from "@/utils/BudgetStatus";
import { numberToCurrency } from "@/utils/numberToCurrency";

import { useModalContext } from "@/context/modal.context";
import { useBudgetContext } from "@/context/budget.context";

import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Loading } from "@/components/Loading";
import { StatusBadge } from "@/components/StatusBadge";
import { ServiceListCard } from "@/components/ServiceListCard";
import { ScreenWithFooter } from "@/components/ScreenWithFooter";

export function BudgetDetails() {
  const [isLoading, setIsLoading] = useState(false);
  const [budget, setBudget] = useState<BudgetResponse | null>(null);
  const [isActing, setIsActing] = useState(false);

  const { navigate } = useNavigation();
  const { params } = useRoute();
  const { id } = params as { id: string };

  const { openModal } = useModalContext();
  const { findBudgetById, removeBudget, createBudget } = useBudgetContext();

  const isFirstLoad = useRef(true);

  const getDetails = useCallback(async () => {
    try {
      // So mostra o loading na primeira abertura; ao voltar da edicao,
      // atualiza os dados sem piscar a tela.
      if (isFirstLoad.current) setIsLoading(true);

      const data = await findBudgetById(id);
      setBudget(data);
    } catch (error) {
      console.log(error);
      openModal({
        type: "ERROR",
        message: "Não foi possível carregar os detalhes do orçamento.",
      });
      navigate("home");
    } finally {
      isFirstLoad.current = false;
      setIsLoading(false);
    }
  }, [findBudgetById, id, navigate, openModal]);

  // A tela de detalhes continua montada embaixo da de edicao, entao
  // buscar so na montagem deixava os dados velhos ao voltar do salvar.
  useFocusEffect(
    useCallback(() => {
      void getDetails();
    }, [getDetails]),
  );

  async function handleRemove() {
    if (isActing) return;

    try {
      setIsActing(true);
      // setIsLoading(true);

      await removeBudget(id);

      navigate("home");
    } catch (error) {
      console.log(error);
      openModal({
        type: "ERROR",
        message: "Não foi possível excluir o orçamento.",
      });
      setIsActing(false);
      return;
    }

    if (budget) {
      openModal({
        type: "SUCCESS",
        message: "Orçamento excluído com sucesso.",
      });
    }
  }

  async function handleDuplicateBudget() {
    if (budget && !isActing) {
      setIsActing(true);

      try {
        await createBudget({
          id: Math.random().toString(36).substring(2),
          title: budget.title,
          client: budget.client,
          status: budget.status,
          items: budget.items.map((item) => ({
            ...item,
            id: Math.random().toString(36).substring(2),
          })),
          discountPct: budget.discountPct,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        navigate("home");

        openModal({
          type: "SUCCESS",
          message: "Orçamento duplicado com sucesso",
        });
      } catch (error) {
        console.log(error);
        setIsActing(false);
        openModal({
          type: "ERROR",
          message: "Não foi possível duplicar o orçamento.",
        });
      }
    }
  }

  async function handleShareBudget() {
    if (!budget) return;

    const services = budget.items
      .map(
        (item) =>
          `- ${item.description} — ${item.qty} x ${numberToCurrency(item.price)} = ${numberToCurrency(item.price * item.qty)}`,
      )
      .join("\n");

    const discountLine =
      budget.discount > 0
        ? `\nDesconto (${budget.discountPct ?? 0}%): -${numberToCurrency(budget.discount)}`
        : "";

    const message = [
      `Orçamento: ${budget.title}`,
      `Cliente: ${budget.client}`,
      `Status: ${BudgetStatusDescription[budget.status]}`,
      "",
      "Serviços inclusos:",
      services,
      "",
      `Subtotal: ${numberToCurrency(budget.subtotal)}${discountLine}`,
      `Investimento total: ${numberToCurrency(budget.total)}`,
    ].join("\n");

    try {
      await Share.share(
        {
          title: `Orçamento - ${budget.title}`,
          message,
        },
        {
          dialogTitle: "Compartilhar orçamento",
          subject: `Orçamento - ${budget.title}`,
        },
      );
    } catch (error) {
      console.log(error);
      openModal({
        type: "ERROR",
        message:
          `Não foi possível compartilhar o orçamento. ${error instanceof Error ? error.message : ""}`.trim(),
      });
    }
  }

  function handleOpenConfirmModal() {
    openModal({
      type: "CONFIRM",
      title: "Excluir orçamento?",
      message: `Deseja realmente excluir o orçamento? \nEsta ação não pode ser desfeita.`,
      onConfirm: () => void handleRemove(),
    });
  }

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
          <Footer containerStyle={{ justifyContent: "flex-start" }}>
            <Button
              icon={{ name: "trash" }}
              variant="danger"
              accessibilityLabel="Excluir orçamento"
              disabled={isActing}
              onPress={handleOpenConfirmModal}
            />

            <Button
              icon={{ name: "copy" }}
              variant="secondary"
              accessibilityLabel="Duplicar orçamento"
              disabled={isActing}
              onPress={() => void handleDuplicateBudget()}
            />

            <Button
              icon={{ name: "edit-pen" }}
              variant="secondary"
              accessibilityLabel="Editar orçamento"
              onPress={() => navigate("new", { id: budget.id })}
            />

            <Button
              title="Compartilhar"
              icon={{ name: "direction-up-right" }}
              containerStyle={{ flex: 1, minWidth: 176 }}
              onPress={() => void handleShareBudget()}
            />
          </Footer>
        }
      >
        <ServiceListCard data={budget} />
      </ScreenWithFooter>
    </View>
  );
}
