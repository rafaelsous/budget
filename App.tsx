import {
  Lato_400Regular,
  Lato_700Bold,
  useFonts,
} from "@expo-google-fonts/lato";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetContextProvider } from "@/context/bottomsheet.context";

import { Routes } from "@/routes";

import { Loading } from "@/components/Loading";
import { StatusBar } from "react-native";
import { BudgetContextProvider } from "@/context/budget.context";
import { ModalContextProvider } from "@/context/modal.context";

export default function App() {
  const [fontsLoaded] = useFonts({
    Lato_400Regular,
    Lato_700Bold,
  });

  return fontsLoaded ? (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ModalContextProvider>
          <BudgetContextProvider>
            <BottomSheetContextProvider>
              <StatusBar
                barStyle="dark-content"
                backgroundColor="transparent"
                translucent
              />

              <Routes />
            </BottomSheetContextProvider>
          </BudgetContextProvider>
        </ModalContextProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  ) : (
    <Loading />
  );
}
