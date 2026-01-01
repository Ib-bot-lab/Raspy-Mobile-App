import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useAuth } from "../context/AuthContext";

export default function ProfileScreen({ navigation }) {
  const { user, logout, loading } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const getRandomColor = (name) => {
    const colors = [
      "#F44336", "#E91E63", "#9C27B0", "#3F51B5", "#03A9F4",
      "#009688", "#8BC34A", "#FF9800", "#795548",
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Logout", 
          style: "destructive",
          onPress: performLogout
        }
      ]
    );
  };

  const performLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert("Error", "Failed to logout");
    } finally {
      setLoggingOut(false);
    }
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#25D366" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.avatar,
          { backgroundColor: getRandomColor(user.name) },
        ]}
      >
        <Text style={styles.letterText}>
          {user.name?.charAt(0)?.toUpperCase() || 'U'}
        </Text>
      </View>
      
      <Text style={styles.name}>{user.name || 'User'}</Text>
      <Text style={styles.phone}>{user.phone || 'No phone number'}</Text>
      <Text style={styles.email}>{user.email || 'No email'}</Text>
      
      <TouchableOpacity
        style={[styles.button, styles.primaryButton]}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Back to Chats</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.button, styles.logoutButton]}
        onPress={handleLogout}
        disabled={loggingOut}
      >
        {loggingOut ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Logout</Text>
        )}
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
    marginVertical: 5,
  },
  email: { 
    fontSize: 16, 
    color: "gray", 
    marginBottom: 30,
  },
  button: {
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    width: "80%",
    alignItems: "center",
  },
  primaryButton: {
    backgroundColor: "#25D366",
  },
  logoutButton: {
    backgroundColor: "#FF3B30",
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