import { Text, View } from "react-native";
import Navigation from "@/components/Navigation";
import { AuthProvider, useAuth } from "@/components/context/AuthContext";
import { ChatProvider } from "@/components/context/ChatContext";

import { useFonts } from "expo-font";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function RootLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ height: "100%", marginTop: insets.top }}>
      <AuthProvider>
        <ChatProvider>
          <Navigation />
        </ChatProvider>
      </AuthProvider>
    </View>
  );
}
