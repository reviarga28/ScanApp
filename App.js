// App.js
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import "./assets/css/global.css";
import HomeScreen from "./screens/HomeScreen";
import QRScanner from "./screens/QRScanner";
import QRResultScreen from "./screens/QRResultScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="QRScanner" component={QRScanner} />
        <Stack.Screen name="QRResult" component={QRResultScreen} /> 
      </Stack.Navigator>
    </NavigationContainer>
  );
}
