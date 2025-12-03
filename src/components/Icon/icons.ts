import Tag from "@/assets/icons/tag.svg";
import Copy from "@/assets/icons/copy.svg";
import Plus from "@/assets/icons/plus.svg";
import Shop from "@/assets/icons/shop.svg";
import Check from "@/assets/icons/check.svg";
import Minus from "@/assets/icons/minus.svg";
import Filter from "@/assets/icons/filter.svg";
import Search from "@/assets/icons/search.svg";
import Trash from "@/assets/icons/trash-2.svg";
import EditPen from "@/assets/icons/edit-pen.svg";
import Calendar from "@/assets/icons/calendar.svg";
import Multiply from "@/assets/icons/multiply.svg";
import CreditCard from "@/assets/icons/credit-card.svg";
import ChevronLeft from "@/assets/icons/chevron-left.svg";
import ChevronRight from "@/assets/icons/chevron-right.svg";
import NoteWithText from "@/assets/icons/note-with-text.svg";
import DirectionUpRight from "@/assets/icons/direction-up-right.svg";

export const icons = {
  tag: Tag,
  copy: Copy,
  plus: Plus,
  shop: Shop,
  check: Check,
  minus: Minus,
  trash: Trash,
  filter: Filter,
  search: Search,
  calendar: Calendar,
  multiply: Multiply,
  "edit-pen": EditPen,
  "credit-card": CreditCard,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  "note-with-text": NoteWithText,
  "direction-up-right": DirectionUpRight,
};

export type IconName = keyof typeof icons;
