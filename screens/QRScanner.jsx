import { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Easing,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function QRScanner() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const navigation = useNavigation();
  const scanLinePos = new Animated.Value(0);

  useEffect(() => {
    if (isCameraReady && !scanned) {
      const animateScanLine = () => {
        scanLinePos.setValue(0);
        Animated.timing(scanLinePos, {
          toValue: 1,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        }).start(({ finished }) => {
          if (finished) {
            animateScanLine();
          }
        });
      };

      animateScanLine();
    }
  }, [isCameraReady, scanned]);

  useEffect(() => {
    if (permission?.granted) {
      const timer = setTimeout(() => {
        setIsCameraReady(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [permission]);

  if (!permission) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-900">
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-900 p-6">
        <View className="items-center justify-center bg-gray-800 p-8 rounded-2xl shadow-lg">
          <Ionicons
            name="camera-outline"
            size={64}
            color="#3B82F6"
            className="mb-6"
          />
          <Text className="text-white text-xl font-bold mb-4 text-center">
            Izin Kamera Diperlukan
          </Text>
          <Text className="text-gray-300 text-center mb-8">
            Aplikasi memerlukan akses kamera untuk dapat memindai QR Code
          </Text>
          <TouchableOpacity
            onPress={requestPermission}
            className="bg-blue-500 py-4 px-8 rounded-xl w-full items-center"
          >
            <Text className="text-white font-bold text-lg">
              Berikan Izin Kamera
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleBarcodeScanned = ({ data }) => {
    setScanned(true);
    navigation.navigate("QRResult", { qrData: data });
  };

  const handleCameraReady = () => {
    setIsCameraReady(true);
  };

  const scanLineAnimation = scanLinePos.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 260],
  });

  return (
    <View className="flex-1 bg-gray-900">
      {isCameraReady ? (
        <CameraView
          style={{ flex: 1 }}
          facing="back"
          onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
          onCameraReady={handleCameraReady}
        />
      ) : (
        <View className="flex-1 items-center justify-center bg-gray-800">
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text className="text-white mt-4 text-lg">Menyiapkan kamera...</Text>
        </View>
      )}

      <View className="absolute top-0 left-0 right-0 bottom-0 justify-center items-center pointer-events-none">
        <View className="w-64 h-64 border-4 border-blue-400 rounded-xl bg-transparent relative">
          <View className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-blue-400 rounded-tl"></View>
          <View className="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-blue-400 rounded-tr"></View>
          <View className="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-blue-400 rounded-bl"></View>
          <View className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-blue-400 rounded-br"></View>

          {!scanned && isCameraReady && (
            <Animated.View
              className="absolute left-0 right-0 h-1 bg-blue-400 rounded-full"
              style={{
                transform: [{ translateY: scanLineAnimation }],
              }}
            />
          )}
        </View>
      </View>

      <View className="absolute bottom-20 left-0 right-0 items-center p-6 bg-black/70">
        <Text className="text-white text-lg font-semibold mb-4 text-center">
          Arahkan kamera ke QR Code dalam frame
        </Text>

        {scanned ? (
          <TouchableOpacity
            onPress={() => setScanned(false)}
            className="bg-blue-600 py-3 px-6 rounded-xl flex-row items-center mb-3"
          >
            <Ionicons
              name="scan-outline"
              size={20}
              color="white"
              className="mr-2"
            />
            <Text className="text-white font-bold text-base">Scan</Text>
          </TouchableOpacity>
        ) : (
          <View className="flex-row items-center mb-6">
            <Ionicons
              name="qr-code-outline"
              size={20}
              color="#60A5FA"
              className="mr-2"
            />
            <Text className="text-blue-300">Pemindaian aktif</Text>
          </View>
        )}
      </View>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="absolute top-12 left-6 bg-black/50 p-3 rounded-full"
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}
