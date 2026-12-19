import { Text, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { numberToCurrency } from "@/utils/numberToCurrency";

import { Icon } from "../Icon";

type BudgetTotal = {
  subtotal: number;
  discount: number;
  total: number;
  percent: number;
};

type Props = {
  data: BudgetTotal;
};

export function PriceCard({ data }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Icon
          name="credit-card"
          size={theme.ICON_SIZE.MD}
          color={theme.COLORS.PURPLE_BASE}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.subtotal}>
          <Text style={styles.label}>Subtotal</Text>
          <Text style={styles.subtotalValue}>
            {numberToCurrency(data.subtotal)}
          </Text>
        </View>

        {data.discount > 0 && (
          <View style={styles.discount}>
            <View style={styles.discountGroup}>
              <Text style={styles.label}>Desconto</Text>
              <View style={styles.discountBadge}>
                <Text style={styles.percent}>{data.percent}% off</Text>
              </View>
            </View>

            <Text style={styles.discountValue}>
              - {numberToCurrency(data.discount)}
            </Text>
          </View>
        )}

        <View style={styles.separator} />

        <View style={styles.total}>
          <Text style={styles.totalLabel}>Investimento total</Text>
          <Text style={styles.currencySymbol}>
            R${" "}
            <Text style={styles.totalValue}>
              {numberToCurrency(data.total, true)}
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}
