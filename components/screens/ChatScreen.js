import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { useChat } from "../context/ChatContext";

export default function ChatScreen({ route, navigation }) {
  const { user: otherUser } = route.params;
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const { user: currentUser } = useAuth();
  const { getChatMessages, sendMessage, deleteMessage, refreshMessages } =
    useChat();
  const flatListRef = useRef(null);

  const messages = getChatMessages(otherUser.phone);

  useEffect(() => {
    // Refresh messages when screen loads
    refreshMessages();

    if (messages.length > 0 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length]);

  const handleSendMessage = async () => {
    const messageText = input.trim();
    if (messageText === "" || !currentUser) return;

    setSending(true);
    try {
      await sendMessage(otherUser.phone, messageText);
      setInput("");

      // Scroll to bottom after sending
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (error) {
      console.error("Send message error:", error);
      Alert.alert("Error", "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const handleDeleteMessage = (messageId) => {
    Alert.alert(
      "Delete Message",
      "Are you sure you want to delete this message?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteMessage(messageId),
        },
      ]
    );
  };

  const formatTime = (timeString) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const getRandomColor = (name) => {
    const colors = [
      "#F44336",
      "#E91E63",
      "#9C27B0",
      "#3F51B5",
      "#03A9F4",
      "#009688",
      "#8BC34A",
      "#FF9800",
      "#795548",
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const renderMessage = ({ item }) => {
    const isMe = item.senderPhone === currentUser?.phone;

    return (
      <TouchableOpacity
        style={[
          styles.messageContainer,
          isMe ? styles.myMessageContainer : styles.theirMessageContainer,
        ]}
        onLongPress={() => handleDeleteMessage(item.$id)}
      >
        <View
          style={[
            styles.message,
            isMe ? styles.myMessage : styles.theirMessage,
          ]}
        >
          <Text style={styles.messageText}>{item.message}</Text>
          <Text
            style={[
              styles.timeText,
              isMe ? styles.myTimeText : styles.theirTimeText,
            ]}
          >
            {formatTime(item.timestamp)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header - Now clickable to go to profile */}
      <TouchableOpacity
        style={styles.header}
        onPress={() =>
          navigation.navigate("ContactProfile", { user: otherUser })
        }
      >
        <View
          style={[
            styles.letterAvatar,
            { backgroundColor: getRandomColor(otherUser.name) },
          ]}
        >
          <Text style={styles.letterText}>
            {otherUser.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{otherUser.name}</Text>
          {/* <Text style={styles.headerStatus}>Online</Text> */}
        </View>
      </TouchableOpacity>

      {/* Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.$id}
        renderItem={renderMessage}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No messages yet</Text>
            <Text style={styles.emptySubtext}>Start a conversation!</Text>
          </View>
        }
      />

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
          style={styles.input}
          multiline
          maxLength={500}
          editable={!sending}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            (input.trim() === "" || sending) && styles.sendButtonDisabled,
          ]}
          onPress={handleSendMessage}
          disabled={input.trim() === "" || sending}
        >
          {sending ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.sendButtonText}>Send</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
  },
  headerStatus: {
    color: "#25D366",
    fontSize: 12,
    marginTop: 2,
  },
  messagesList: { flex: 1 },
  messagesContent: { paddingVertical: 10 },
  messageContainer: {
    marginVertical: 4,
    paddingHorizontal: 12,
  },
  myMessageContainer: { alignItems: "flex-end" },
  theirMessageContainer: { alignItems: "flex-start" },
  message: {
    padding: 12,
    borderRadius: 18,
    maxWidth: "70%",
  },
  myMessage: {
    backgroundColor: "#DCF8C6",
  },
  theirMessage: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  messageText: { fontSize: 16, color: "#000", lineHeight: 20 },
  timeText: { fontSize: 12, marginTop: 4, opacity: 0.7 },
  myTimeText: { textAlign: "right", color: "#000" },
  theirTimeText: { color: "#666" },
  inputContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    alignItems: "flex-end",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  input: {
    flex: 1,
    padding: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 15,
    fontSize: 16,
    maxHeight: 100,
    backgroundColor: "#f0f0f0",
  },
  sendButton: {
    backgroundColor: "#aedabeff",
    padding: 12,
    borderRadius: 15,
    marginLeft: 8,
    minWidth: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonDisabled: { backgroundColor: "#90EE90" },
  sendButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  letterAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  letterText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },
  emptyText: { fontSize: 18, color: "#666", fontWeight: "bold" },
  emptySubtext: { fontSize: 14, color: "#999", marginTop: 8 },
});
