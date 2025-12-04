import React from "react";
import { KeyboardAvoidingView, ScrollView } from "react-native";

import { useKeyboardOffset } from "@/hooks/useKeyboardOffset";

type Props = {
  children: React.ReactNode;
  footer: React.ReactNode;
};

export function ScreenWithFooter({ children, footer }: Readonly<Props>) {
  const keyboardOffset = useKeyboardOffset();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="height"
      keyboardVerticalOffset={keyboardOffset}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 60 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>

      {footer}
    </KeyboardAvoidingView>
  );
}
