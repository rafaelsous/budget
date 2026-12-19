export default {
  COLORS: {
    WHITE: "#FFFFFF",
    BLACK: "#000000",
    // Roxo um pouco mais profundo: texto branco e ícones sobre o roxo
    // claro ficam acima de 4,5:1 sem precisar de um roxo "neon".
    PURPLE_LIGHT: "#E4DEFA",
    PURPLE_BASE: "#5F3CE6",
    // Cinzas suavizados: o texto principal sai do quase-preto (19:1,
    // cansativo) para ~15:1, e o texto secundário fica entre 5:1 e 9:1.
    GRAY_100: "#F7F7F9",
    GRAY_200: "#F0F0F3",
    GRAY_300: "#D8D6DF",
    GRAY_400: "#6E6F78",
    GRAY_500: "#5C5D66",
    GRAY_600: "#45464E",
    GRAY_700: "#26262C",
    // Bordas de campos e botões precisam ser percebidas sem esforço:
    // BORDER é separador decorativo, BORDER_STRONG delimita controles.
    BORDER: "#D8D6DF",
    BORDER_STRONG: "#96939F",
    RED_LIGHT: "#FDE3E3",
    RED_BASE: "#C93F3F",
    RED_DARK: "#8F3535",
    GREEN_LIGHT: "#D9F5D8",
    GREEN_BASE: "#3E9E3D",
    GREEN_DARK: "#276B26",
    BLUE_LIGHT: "#DDF2FC",
    BLUE_BASE: "#1F8FC4",
    BLUE_DARK: "#185E7D",
  },
  FONT_FAMILY: { REGULAR: "Lato_400Regular", BOLD: "Lato_700Bold" },
  // Escala única: XS só para rótulos/badges, SM texto secundário,
  // MD corpo e campos, LG títulos de seção/tela, XL título principal.
  FONT_SIZE: { XS: 13, SM: 15, MD: 17, LG: 20, XL: 24 },
  ICON_SIZE: { SM: 18, MD: 22, LG: 24 },
  SPACING: { XS: 4, SM: 8, MD: 12, LG: 16, XL: 20, XXL: 24, XXXL: 32 },
  RADIUS: { SM: 12, MD: 16, LG: 20, XL: 28, PILL: 999 },
  // Altura padrão de botões e campos de uma linha; alvo de toque
  // mínimo de qualquer elemento tocável.
  CONTROL_HEIGHT: 56,
  TOUCH_TARGET: 48,
};
