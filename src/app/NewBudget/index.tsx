import { useState } from "react";
import { Text, View } from "react-native";

import { styles } from "./styles";

import { BudgetStatus, BUDGET_STATUS_KEYS } from "@/utils/BudgetStatus";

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
  const [isOpenOverlay, setIsOpenOverlay] = useState(false);
  const [quantity, setQuantity] = useState(1);

  function handleCloseOverlay() {
    setIsOpenOverlay(false);
  }

  function handleIncrementQuantity() {
    setQuantity(quantity + 1);
  }

  function handleDecrementQuantity() {
    setQuantity(quantity > 1 ? quantity - 1 : 1);
  }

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
                {BUDGET_STATUS_KEYS.map((item) => (
                  <View key={item} style={styles.statusItem}>
                    <RadioButton
                      selected={status === BudgetStatus[item]}
                      onPress={() => setStatus(BudgetStatus[item])}
                    >
                      <StatusBadge status={BudgetStatus[item]} />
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
                <ServiceCard />
                <ServiceCard />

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
                    <Text style={styles.totalItens}>8 itens</Text>
                    <Text style={styles.subtotalCurrency}>
                      R$ <Text style={styles.subtotalValue}>3.847,50</Text>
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
                    />
                  </View>

                  <Text style={styles.discountCurrency}>
                    - R$ <Text style={styles.discountValue}>200,00</Text>
                  </Text>
                </View>
              </>
            }
            footer={
              <View style={styles.investimentFooter}>
                <Text style={styles.footerLabel}>Valor total</Text>
                <View style={styles.totalGroup}>
                  <Text style={styles.discountTotal}>R$ 4.050,00</Text>
                  <Text style={styles.totalCurrency}>
                    R$ <Text style={styles.totalValue}>3.847,50</Text>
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
            <Input placeholder="Serviço prestado" />
            <Input isTextArea placeholder="Descrição do serviço" />

            <View style={styles.amountGroup}>
              <Input
                placeholder="0,00"
                preffix="R$"
                containerStyle={{ flex: 1 }}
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
            <Button title="Salvar" icon={{ name: "check" }} />
          </Footer>
        }
      />
    </View>
  );
}
