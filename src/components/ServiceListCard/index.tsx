import { View } from "react-native";
import { useEffect, useState } from "react";

import { styles } from "./styles";

import { BudgetStorage } from "@/storage/budgetsStorage";

import { PriceCard } from "../PriceCard";
import { ServiceCard } from "../ServiceCard";
import { SectionInfo } from "../SectionInfo";
import { BudgetSummaryCard } from "../BudgetSummaryCard";

type Props = {
  data: BudgetStorage;
};

export function ServiceListCard({ data }: Readonly<Props>) {
  const [discountValue, setDiscountValue] = useState(0);
  const [subtotal, setSubtotal] = useState(0);

  useEffect(() => {
    const subtotalCalculated = data.services.reduce((acc, service) => {
      return acc + service.price * service.quantity;
    }, 0);

    setSubtotal(subtotalCalculated);
  }, [data.services]);

  useEffect(() => {
    const discountCalculated =
      Math.floor(subtotal * data.discountPercent!) / 100;
    setDiscountValue(discountCalculated);
  }, []);

  return (
    <View style={styles.container}>
      <BudgetSummaryCard data={data} />

      <SectionInfo
        title="Serviços inclusos"
        icon="note-with-text"
        content={data.services.map((service) => (
          <ServiceCard key={service.id} data={service} isRead />
        ))}
      />

      <PriceCard
        data={{
          discount: discountValue,
          percent: data.discountPercent ?? 0,
          subtotal,
          total: subtotal - discountValue,
        }}
      />
    </View>
  );
}
