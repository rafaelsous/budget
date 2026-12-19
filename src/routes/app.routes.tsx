import { createNativeStackNavigator } from "@react-navigation/native-stack";

import theme from "@/theme";

import { RootStackParamList } from "@/@types/navigation";

import { Home } from "@/app/Home";
import { NewBudget } from "@/app/NewBudget";
import { BudgetDetails } from "@/app/BudgetDetails";

const { Navigator, Screen } = createNativeStackNavigator<RootStackParamList>();

export function AppRoutes() {
  return (
    <Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: theme.COLORS.GRAY_200,
        },
      }}
    >
      <Screen name="home" component={Home} />
      <Screen name="new" component={NewBudget} />
      <Screen name="details" component={BudgetDetails} />
    </Navigator>
  );
}
