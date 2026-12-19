import React, { useEffect, useRef } from "react";
import {
  ScrollView,
  TextInput,
  useWindowDimensions,
  View,
  type ScrollViewInstance,
} from "react-native";

import { useKeyboardOffset } from "@/hooks/useKeyboardOffset";

type Props = {
  children: React.ReactNode;
  footer: React.ReactNode;
};

export function ScreenWithFooter({ children, footer }: Readonly<Props>) {
  const keyboardOffset = useKeyboardOffset();
  const { height: windowHeight } = useWindowDimensions();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const scrollOffset = useRef(0);
  const footerHeight = useRef(0);

  // Com o teclado aberto, rola ate o campo focado ficar totalmente
  // visivel acima do rodape (que ja foi empurrado para cima do teclado).
  useEffect(() => {
    if (!keyboardOffset) return;

    const timer = setTimeout(() => {
      const focused = TextInput.State.currentlyFocusedInput();
      focused?.measureInWindow((_x, y, _width, height) => {
        const visibleBottom =
          windowHeight - keyboardOffset - footerHeight.current - 16;
        const overflow = y + height - visibleBottom;
        if (overflow > 0) {
          scrollRef.current?.scrollTo({
            y: scrollOffset.current + overflow,
            animated: true,
          });
        }
      });
    }, 60);

    return () => clearTimeout(timer);
  }, [keyboardOffset, windowHeight]);

  return (
    <View style={{ flex: 1, paddingBottom: keyboardOffset }}>
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onScroll={(event) => {
          scrollOffset.current = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
      >
        {children}
      </ScrollView>

      <View
        onLayout={(event) => {
          footerHeight.current = event.nativeEvent.layout.height;
        }}
      >
        {footer}
      </View>
    </View>
  );
}
