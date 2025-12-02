import {
  Lato_400Regular,
  Lato_700Bold,
  useFonts,
} from "@expo-google-fonts/lato";

import { Routes } from "@/routes";

import { Loading } from "@/components/Loading";

export default function App() {
  const [fontsLoaded] = useFonts({
    Lato_400Regular,
    Lato_700Bold,
  });

  return fontsLoaded ? <Routes /> : <Loading />;
}
