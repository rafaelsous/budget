import {
  Lato_400Regular,
  Lato_700Bold,
  useFonts,
} from "@expo-google-fonts/lato";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetContextProvider } from "@/context/bottomsheet.context";

import { Routes } from "@/routes";

import { StatusBar } from "react-native";
import { BudgetContextProvider } from "@/context/budget.context";
import { ModalContextProvider } from "@/context/modal.context";

// Segura a splash nativa ate as fontes carregarem, para nao piscar
// uma tela de loading entre a splash e a primeira tela.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Lato_400Regular,
    Lato_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ModalContextProvider>
          <BudgetContextProvider>
            <BottomSheetContextProvider>
              <StatusBar
                barStyle="dark-content"
              />

              <Routes />
            </BottomSheetContextProvider>
          </BudgetContextProvider>
        </ModalContextProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
