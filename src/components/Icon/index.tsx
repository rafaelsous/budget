import { ColorValue } from "react-native";

import theme from "@/theme";
import { IconName, icons } from "./icons";

type Props = {
  name: IconName;
  size?: number;
  color?: ColorValue;
};

function Icon({
  name,
  size = theme.ICON_SIZE.LG,
  color = theme.COLORS.GRAY_700,
}: Readonly<Props>) {
  const Svg = icons[name];

  return <Svg width={size} height={size} color={color} />;
}

export { Icon, IconName };
