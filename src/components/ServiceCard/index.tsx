import { Text, View } from "react-native";

import { styles } from "./styles";

import { Item } from "@/storage/budgetsStorage";

import { numberToCurrency } from "@/utils/numberToCurrency";

import { IconButton } from "../IconButton";

type Props = {
  data: Item;
  isRead?: boolean;
  onEdit?: () => void;
};

export function ServiceCard({ data, isRead = false, onEdit }: Readonly<Props>) {
  const separatorIndex = data.description.indexOf(" — ");
  const title =
    separatorIndex >= 0
      ? data.description.slice(0, separatorIndex)
      : data.description;
  const description =
    separatorIndex >= 0
      ? data.description.slice(separatorIndex + 3)
      : undefined;

  return (
    <View style={styles.container}>
      <View style={styles.group}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {!!description && (
          <Text style={styles.description} numberOfLines={isRead ? 2 : 1}>
            {description}
          </Text>
        )}
      </View>

      <View style={styles.amountGroupContainer}>
        <Text style={styles.amountGroup}>
          R${" "}
          <Text style={styles.amount}>
            {numberToCurrency(data.price, true)}
          </Text>
        </Text>
        <Text style={styles.quantity}>Qt: {data.qty}</Text>
      </View>

      {!isRead && onEdit && (
        <IconButton
          icon="edit-pen"
          variant="tinted"
          accessibilityLabel={`Editar serviço ${title}`}
          onPress={onEdit}
        />
      )}
    </View>
  );
}
