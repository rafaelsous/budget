import Tag from "@/assets/icons/tag.svg";
import Shop from "@/assets/icons/shop.svg";
import Search from "@/assets/icons/search.svg";
import EditPen from "@/assets/icons/edit-pen.svg";
import CreditCard from "@/assets/icons/credit-card.svg";
import ChevronLeft from "@/assets/icons/chevron-left.svg";
import NoteWithText from "@/assets/icons/note-with-text.svg";

export const icons = {
  tag: Tag,
  shop: Shop,
  search: Search,
  "edit-pen": EditPen,
  "credit-card": CreditCard,
  "chevron-left": ChevronLeft,
  "note-with-text": NoteWithText,
};

export type IconName = keyof typeof icons;
