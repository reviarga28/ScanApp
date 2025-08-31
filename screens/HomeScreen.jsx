import React from "react";
import { View, Text, Button } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View className="flex-1 items-center justify-center bg-gray-900">
      <Text className="text-red-500 text-xl mb-4">Home</Text>
      <Button title="Scan QR Code" onPress={() => navigation.navigate("QRScanner")} />
    </View>
  );
}
