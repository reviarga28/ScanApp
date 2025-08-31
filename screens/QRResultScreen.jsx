import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  ScrollView,
  Alert,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";

export default function QRResultScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { qrData } = route.params;
  const [dataType, setDataType] = useState("text");
  const [isUrl, setIsUrl] = useState(false);

  useEffect(() => {
    // Deteksi tipe data
    if (qrData.startsWith("http")) {
      setDataType("url");
      setIsUrl(true);
    } else if (qrData.startsWith("mailto:")) {
      setDataType("email");
    } else if (qrData.startsWith("tel:")) {
      setDataType("phone");
    } else if (qrData.startsWith("geo:")) {
      setDataType("location");
    } else if (qrData.startsWith("BEGIN:VCARD")) {
      setDataType("contact");
    } else if (qrData.startsWith("SMSTO:") || qrData.startsWith("sms:")) {
      setDataType("sms");
    } else if (qrData.startsWith("WiFi:")) {
      setDataType("wifi");
    } else {
      setDataType("text");
    }
  }, [qrData]);

  const handleOpenLink = () => {
    if (isUrl) {
      Linking.openURL(qrData).catch((err) => {
        Alert.alert("Error", "Gagal membuka link: " + err.message);
      });
    }
  };

  const getDataTypeIcon = () => {
    switch (dataType) {
      case "url":
        return "link";
      case "email":
        return "mail";
      case "phone":
        return "call";
      case "location":
        return "location";
      case "contact":
        return "person";
      case "sms":
        return "chatbubble";
      case "wifi":
        return "wifi";
      default:
        return "document-text";
    }
  };

  const getDataTypeName = () => {
    switch (dataType) {
      case "url":
        return "URL/Link";
      case "email":
        return "Email";
      case "phone":
        return "Nomor Telepon";
      case "location":
        return "Lokasi";
      case "contact":
        return "Kontak";
      case "sms":
        return "SMS";
      case "wifi":
        return "Wi-Fi";
      default:
        return "Teks";
    }
  };

  const getDataTypeColor = () => {
    switch (dataType) {
      case "url":
        return "text-blue-500";
      case "email":
        return "text-red-500";
      case "phone":
        return "text-green-500";
      case "location":
        return "text-orange-500";
      case "contact":
        return "text-purple-500";
      case "sms":
        return "text-teal-500";
      case "wifi":
        return "text-indigo-500";
      default:
        return "text-gray-500";
    }
  };

  const copyToClipboard = async () => {
    Alert.alert("Info", "Data QR Code siap disalin");
  };

  return (
    <View className="flex-1 bg-gray-100">
      <ScrollView
        className="flex-1 p-5"
        contentContainerStyle={{ alignItems: "center" }}
      >
        <View className="w-full items-center mb-8 mt-10">
          <View
            className={`bg-white p-5 rounded-full shadow-lg mb-4 ${getDataTypeColor().replace("text", "bg")} bg-opacity-10`}
          >
            <Ionicons
              name={getDataTypeIcon()}
              size={40}
              className={getDataTypeColor()}
            />
          </View>
          <Text className="text-2xl font-bold text-gray-800">
            Hasil Pemindaian QR Code
          </Text>
          <Text className="text-gray-500 mt-2">Tipe: {getDataTypeName()}</Text>
        </View>

        {/* Data Content */}
        <View className="w-full bg-white rounded-2xl p-6 shadow-md mb-6">
          <Text className="text-gray-500 text-sm font-medium mb-3">
            Konten QR Code:
          </Text>

          <View className="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <Text
                className="text-base break-words"
                selectable={true}
                selectionColor="#3B82F6"
              >
                {qrData}
              </Text>
            </ScrollView>
          </View>

          <View className="flex-row justify-between mt-5">
            <TouchableOpacity
              className="flex-row items-center bg-gray-100 py-2 px-4 rounded-lg"
              onPress={copyToClipboard}
            >
              <Ionicons name="copy-outline" size={18} color="#4B5563" />
              <Text className="text-gray-600 ml-2">Salin</Text>
            </TouchableOpacity>

            {isUrl && (
              <TouchableOpacity
                className="flex-row items-center bg-blue-100 py-2 px-4 rounded-lg"
                onPress={handleOpenLink}
              >
                <Ionicons name="open-outline" size={18} color="#3B82F6" />
                <Text className="text-blue-600 ml-2">Buka Link</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View className="w-full gap-3">
          <TouchableOpacity
            className="bg-blue-600 py-4 rounded-xl flex-row justify-center items-center"
            onPress={() => navigation.navigate("QRScanner")}
          >
            <Ionicons name="scan-outline" size={22} color="white" />
            <Text className="text-white font-bold text-center ml-2">
              Scan Lagi
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-gray-600 py-4 rounded-xl flex-row justify-center items-center"
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back-outline" size={22} color="white" />
            <Text className="text-white font-bold text-center ml-2">
              Kembali
            </Text>
          </TouchableOpacity>
        </View>

        <View className="w-full mt-8 bg-blue-50 p-4 rounded-xl border border-blue-100">
          <View className="flex-row items-start">
            <Ionicons name="information-circle" size={20} color="#3B82F6" />
            <Text className="text-blue-700 ml-2 flex-1">
              QR Code berisi data {getDataTypeName().toLowerCase()}.{" "}
              {isUrl
                ? "Tekan 'Buka Link' untuk mengunjungi situs."
                : "Gunakan 'Salin' untuk menyalin data."}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
