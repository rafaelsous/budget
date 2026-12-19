import { useEffect, useRef, useState } from "react";
import { Keyboard, Platform, useWindowDimensions } from "react-native";

/**
 * Quanto empurrar telas e modais para cima do teclado (0 quando
 * fechado), para aplicar como padding inferior.
 *
 * Calculado a partir de onde o teclado comeca na tela (screenY), e
 * nao da altura que ele declara: a altura declarada pode incluir
 * faixa que nao fica visivel (barra de sugestoes ao focar, area da
 * barra de navegacao), e usar ela deixava um vao vazio abaixo dos
 * botoes que sumia ao digitar. Tambem desconta o quanto a janela ja
 * encolheu sozinha, para nao contar em dobro onde ela encolhe.
 */
export function useKeyboardOffset() {
  const [keyboardTop, setKeyboardTop] = useState<number | null>(null);
  const { width, height } = useWindowDimensions();
  const baseline = useRef({ width, height });

  // Altura da janela sem teclado; reinicia se a largura mudar (rotacao).
  if (baseline.current.width !== width) {
    baseline.current = { width, height };
  } else if (keyboardTop === null && height > baseline.current.height) {
    baseline.current.height = height;
  }

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const show = Keyboard.addListener(showEvent, (event) => {
      setKeyboardTop(event.endCoordinates.screenY);
    });
    const hide = Keyboard.addListener(hideEvent, () => setKeyboardTop(null));

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  if (keyboardTop === null) return 0;

  const visibleKeyboard = baseline.current.height - keyboardTop;
  const windowShrink = Math.max(baseline.current.height - height, 0);
  return Math.max(visibleKeyboard - windowShrink, 0);
}
