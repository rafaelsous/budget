import dayjs from "dayjs";

export function formatDateTime(value: Date, type: "date" | "time"): string {
  return type === "date"
    ? dayjs(value).format("DD/MM/YYYY")
    : dayjs(value).format("HH:mm");
}
