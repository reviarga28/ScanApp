import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import QRScanner from "../screens/QRScanner";
import QRResultScreen from "../screens/QRResultScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="QRScanner" component={QRScanner} options={{ headerShown: false }} />
      <Stack.Screen name="QRResult" component={QRResultScreen} options={{ title: "Hasil Scan" }} />
    </Stack.Navigator>
  );
}
