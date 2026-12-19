import { createContext, useCallback, useContext, useState } from "react";
import { Modal, Pressable, useWindowDimensions, View } from "react-native";
import { useKeyboardOffset } from "@/hooks/useKeyboardOffset";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import theme from "@/theme";

type BottomSheetContextType = {
  openBottomSheet: (content: React.ReactNode) => void;
  closeBottomSheet: () => void;
};

const BottomSheetContext = createContext<BottomSheetContextType>(
  {} as BottomSheetContextType,
);

export function BottomSheetContextProvider({
  children,
}: Readonly<React.PropsWithChildren>) {
  const insets = useSafeAreaInsets();
  const keyboardOffset = useKeyboardOffset();
  const { height: windowHeight } = useWindowDimensions();
  const [content, setContent] = useState<React.ReactNode | null>(null);

  const openBottomSheet = useCallback(
    (newContent: React.ReactNode) => setContent(newContent),
    [],
  );
  const closeBottomSheet = useCallback(() => setContent(null), []);

  return (
    <BottomSheetContext.Provider value={{ openBottomSheet, closeBottomSheet }}>
      {children}
      <Modal
        transparent
        visible={content !== null}
        animationType="slide"
        onRequestClose={closeBottomSheet}
        statusBarTranslucent
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: "rgba(38,38,44,0.35)",
            paddingBottom: keyboardOffset,
          }}
        >
          <Pressable
            style={{ flex: 1 }}
            accessibilityLabel="Fechar"
            onPress={closeBottomSheet}
          />
          <View
            style={{
              maxHeight: Math.max(
                windowHeight - keyboardOffset - insets.top - 24,
                240,
              ),
              backgroundColor: theme.COLORS.WHITE,
              borderTopLeftRadius: theme.RADIUS.XL,
              borderTopRightRadius: theme.RADIUS.XL,
              paddingBottom: insets.bottom,
            }}
          >
            {content}
          </View>
        </View>
      </Modal>
    </BottomSheetContext.Provider>
  );
}

export function useBottomSheetContext() {
  return useContext(BottomSheetContext);
}
