import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useChat } from "../context/ChatContext";

export default function ContactProfileScreen({ route, navigation }) {
  const { user } = route.params;
  const { user: currentUser } = useAuth();
  const { getChatMessages } = useChat();

  const getRandomColor = (name) => {
    const colors = [
      "#F44336", "#E91E63", "#9C27B0", "#3F51B5", "#03A9F4",
      "#009688", "#8BC34A", "#FF9800", "#795548",
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const handleMessage = () => {
    // Just go back to chat screen (it should already exist)
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View
        style={[styles.avatar, { backgroundColor: getRandomColor(user.name) }]}
      >
        <Text style={styles.letterText}>
          {user.name?.charAt(0)?.toUpperCase() || 'U'}
        </Text>
      </View>
      
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.phone}>{user.phone}</Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={handleMessage}
      >
        <Text style={styles.buttonText}>Message</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  name: { 
    fontSize: 24, 
    marginTop: 10, 
    fontWeight: "bold",
    color: "#000",
  },
  phone: { 
    fontSize: 16, 
    color: "gray", 
    marginVertical: 10,
  },
  button: {
    backgroundColor: "#25D366",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    width: "80%",
    alignItems: "center",
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 16,
  },
  letterText: {
    fontSize: 48,
    color: "#fff",
    fontWeight: "bold",
  },
});