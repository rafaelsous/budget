import Tag from "@/assets/icons/tag.svg";
import Shop from "@/assets/icons/shop.svg";
import CreditCard from "@/assets/icons/credit-card.svg";
import ChevronLeft from "@/assets/icons/chevron-left.svg";
import NoteWithText from "@/assets/icons/note-with-text.svg";

export const icons = {
  tag: Tag,
  shop: Shop,
  "credit-card": CreditCard,
  "chevron-left": ChevronLeft,
  "note-with-text": NoteWithText,
};

export type IconName = keyof typeof icons;
