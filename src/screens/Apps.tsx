import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";




import FilmesScreen from "./FilmesScreen";


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen name="Filmes" component={FilmesScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}