import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import theme from "@/theme";
import { View } from "react-native";

type BottomSheetContextType = {
  openBottomSheet: (content: React.ReactNode) => void;
  closeBottomSheet: () => void;
};

const BottomSheetContext = createContext<BottomSheetContextType>(
  {} as BottomSheetContextType
);

export function BottomSheetContextProvider({
  children,
}: Readonly<React.PropsWithChildren>) {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [contentReady, setContentReady] = useState(false);
  const insets = useSafeAreaInsets();

  const [content, setContent] = useState<React.ReactNode | null>(null);

  const openBottomSheet = useCallback(
    (newContent: React.ReactNode) => {
      bottomSheetRef.current?.close();

      requestAnimationFrame(() => {
        setContent(newContent);

        requestAnimationFrame(() => {
          setTimeout(() => {
            bottomSheetRef.current?.expand();
          }, 100);
        });
      });
    },
    [contentReady]
  );

  const closeBottomSheet = useCallback(() => {
    bottomSheetRef.current?.close();
    setContent(null);
  }, []);

  return (
    <BottomSheetContext.Provider value={{ openBottomSheet, closeBottomSheet }}>
      {children}

      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        enableDynamicSizing
        enablePanDownToClose
        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
        backgroundStyle={{
          backgroundColor: theme.COLORS.WHITE,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
        backdropComponent={(props) => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            opacity={0.2}
          />
        )}
      >
        <BottomSheetScrollView
          contentContainerStyle={{ paddingBottom: insets.bottom }}
        >
          <View onLayout={() => setContentReady(true)}>{content}</View>
        </BottomSheetScrollView>
      </BottomSheet>
    </BottomSheetContext.Provider>
  );
}

export function useBottomSheetContext() {
  return useContext(BottomSheetContext);
}
