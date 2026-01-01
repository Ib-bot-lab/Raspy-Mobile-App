import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { useChat } from "../context/ChatContext";

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const { user } = useAuth();
  const { chatList, allUsers, searchResults, loading, handleSearch } = useChat();

  useEffect(() => {
    if (search.trim()) {
      setIsSearching(true);
      handleSearch(search);
    } else {
      setIsSearching(false);
    }
  }, [search]);

  const getRandomColor = (name) => {
    const colors = [
      "#F44336", "#E91E63", "#9C27B0", "#3F51B5", "#03A9F4",
      "#009688", "#8BC34A", "#FF9800", "#795548",
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  if (loading && chatList.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#25D366" />
        <Text style={styles.loadingText}>Loading chats...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>WhatsApp clone</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
          <View
            style={[
              styles.profileIcon,
              { backgroundColor: getRandomColor(user?.name || "User") },
            ]}
          >
            <Text style={styles.letterText}>
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search by name or phone number"
          placeholderTextColor="#777"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Display search results or chat list */}
      {isSearching && search.trim() !== "" ? (
        <FlatList
          data={searchResults}
          keyExtractor={(item) => item.$id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.chatItem}
              onPress={() => navigation.navigate("Chat", { user: item })}
            >
              <View
                style={[
                  styles.letterAvatar,
                  { backgroundColor: getRandomColor(item.name) },
                ]}
              >
                <Text style={styles.letterText}>
                  {item.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.chatInfo}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.phone}>{item.phone}</Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.noResults}>No users found</Text>
          }
        />
      ) : (
        <FlatList
          data={chatList}
          keyExtractor={(item) => item.user.$id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.chatItem}
              onPress={() => navigation.navigate("Chat", { 
                user: item.user 
              })}
            >
              <View
                style={[
                  styles.letterAvatar,
                  { backgroundColor: getRandomColor(item.user.name) },
                ]}
              >
                <Text style={styles.letterText}>
                  {item.user.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.chatInfo}>
                <Text style={styles.name}>{item.user.name}</Text>
                <Text style={styles.lastMessage}>{item.lastMessage.message}</Text>
                <Text style={styles.time}>
                  {formatTime(item.lastMessage.timestamp)}
                </Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No chats yet</Text>
              <Text style={styles.emptySubtext}>
                Search for users to start a conversation
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const formatTime = (timeString) => {
  if (!timeString) return '';
  
  const date = new Date(timeString);
  const now = new Date();
  const diff = now - date;
  
  if (diff < 24 * 60 * 60 * 1000) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } else if (diff < 7 * 24 * 60 * 60 * 1000) {
    return date.toLocaleDateString([], { weekday: 'short' });
  } else {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: 10,
    color: "#666",
    fontSize: 16,
  },
  header: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: { color: "#000", fontSize: 22, fontWeight: "bold" },
  profileIcon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  searchInput: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 15,
    fontSize: 16,
  },
  chatItem: {
    flexDirection: "row",
    padding: 12,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  letterAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  letterText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  chatInfo: { marginLeft: 12, flex: 1 },
  name: { fontSize: 16, fontWeight: "600", color: "#000" },
  lastMessage: { color: "gray", marginTop: 4, fontSize: 14 },
  phone: { color: "gray", marginTop: 2, fontSize: 14 },
  time: { color: "gray", fontSize: 12, marginTop: 2 },
  noResults: { textAlign: "center", color: "gray", marginTop: 20 },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyText: { fontSize: 18, color: "#666", fontWeight: "bold" },
  emptySubtext: { fontSize: 14, color: "#999", marginTop: 8, textAlign: "center" },
});