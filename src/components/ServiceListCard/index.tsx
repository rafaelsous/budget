import { View } from "react-native";
import { useMemo } from "react";

import { styles } from "./styles";

import { QuoteDoc } from "@/storage/budgetsStorage";

import { PriceCard } from "../PriceCard";
import { ServiceCard } from "../ServiceCard";
import { SectionInfo } from "../SectionInfo";
import { BudgetSummaryCard } from "../BudgetSummaryCard";

type Props = {
  data: QuoteDoc;
};

export function ServiceListCard({ data }: Readonly<Props>) {
  const subtotal = useMemo(
    () =>
      data.items.reduce((acc, service) => acc + service.price * service.qty, 0),
    [data.items],
  );
  const discountValue = useMemo(
    () => (subtotal * (data.discountPct ?? 0)) / 100,
    [data.discountPct, subtotal],
  );

  return (
    <View style={styles.container}>
      <BudgetSummaryCard data={data} />

      <SectionInfo
        title="Serviços inclusos"
        icon="note-with-text"
        content={data.items.map((service) => (
          <ServiceCard key={service.id} data={service} isRead />
        ))}
      />

      <PriceCard
        data={{
          discount: discountValue,
          percent: data.discountPct ?? 0,
          subtotal,
          total: subtotal - discountValue,
        }}
      />
    </View>
  );
}
