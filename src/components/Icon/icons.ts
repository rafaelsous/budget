import Shop from "@/assets/icons/shop.svg";
import ChevronLeft from "@/assets/icons/chevron-left.svg";

export const icons = {
  shop: Shop,
  "chevron-left": ChevronLeft,
};

export type IconName = keyof typeof icons;
