import React, { createContext, useState, useContext, useEffect } from "react";
import { 
  getAllUsers, 
  getUserMessages, 
  sendMessage, 
  deleteMessage,
  searchUsers 
} from "../backend/chatService";
import { localStorageService } from "../services/localStorage";
import { useAuth } from "./AuthContext";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [allMessages, setAllMessages] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadAllData();
      startPolling();
    }
    
    return () => {
      stopPolling();
    };
  }, [user]);

  const [pollInterval, setPollInterval] = useState(null);

  const startPolling = () => {
    // Poll every 20 seconds for new messages
    const interval = setInterval(() => {
      if (user) {
        console.log('Polling for new messages...');
        loadUserMessages();
      }
    }, 20000); // 20 seconds
    setPollInterval(interval);
  };

  const stopPolling = () => {
    if (pollInterval) {
      clearInterval(pollInterval);
    }
  };

  const loadAllData = async () => {
    try {
      setLoading(true);
      
      // Load from local storage first
      const localMessages = await localStorageService.getChats();
      const localUsers = await localStorageService.getAllUsers();
      
      setAllMessages(localMessages);
      setAllUsers(localUsers);
      
      // Fetch latest data from server
      await loadUserMessages();
      await loadAllUsers();
    } catch (error) {
      console.error('Load data error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserMessages = async () => {
    if (!user?.phone) return;
    
    try {
      const messages = await getUserMessages(user.phone);
      setAllMessages(messages);
      await localStorageService.saveChats(messages);
    } catch (error) {
      console.error('Load messages error:', error);
    }
  };

  const loadAllUsers = async () => {
    try {
      const users = await getAllUsers();
      setAllUsers(users);
      await localStorageService.saveAllUsers(users);
    } catch (error) {
      console.error('Load users error:', error);
    }
  };

  // Get chat list for home screen
  const getChatList = () => {
    if (!user?.phone || allMessages.length === 0) return [];

    // Get all unique contacts the user has chatted with
    const contactsMap = new Map();

    allMessages.forEach(message => {
      const otherPhone = message.senderPhone === user.phone 
        ? message.receiverPhone 
        : message.senderPhone;

      if (!contactsMap.has(otherPhone)) {
        const contactUser = allUsers.find(u => u.phone === otherPhone);
        if (contactUser) {
          contactsMap.set(otherPhone, {
            user: contactUser,
            lastMessage: message,
            unread: 0
          });
        }
      } else {
        // Update last message if this one is newer
        const existing = contactsMap.get(otherPhone);
        if (new Date(message.timestamp) > new Date(existing.lastMessage.timestamp)) {
          existing.lastMessage = message;
        }
      }
    });

    // Convert to array and sort by last message time
    return Array.from(contactsMap.values())
      .sort((a, b) => new Date(b.lastMessage.timestamp) - new Date(a.lastMessage.timestamp));
  };

  // Get messages for a specific chat
  const getChatMessages = (otherUserPhone) => {
    if (!user?.phone) return [];
    
    return allMessages
      .filter(message => 
        (message.senderPhone === user.phone && message.receiverPhone === otherUserPhone) ||
        (message.senderPhone === otherUserPhone && message.receiverPhone === user.phone)
      )
      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  };

  const handleSearch = (searchTerm) => {
    const results = searchUsers(searchTerm, allUsers);
    setSearchResults(results);
  };

  const sendNewMessage = async (receiverPhone, messageText) => {
    if (!user?.phone) throw new Error("User not logged in");
    
    try {
      const message = await sendMessage(user.phone, receiverPhone, messageText);
      
      // Update local state immediately
      const updatedMessages = [...allMessages, message];
      setAllMessages(updatedMessages);
      await localStorageService.saveChats(updatedMessages);
      
      return message;
    } catch (error) {
      console.error('Send message error:', error);
      throw error;
    }
  };

  const deleteMessageById = async (messageId) => {
    try {
      await deleteMessage(messageId);
      
      // Update local state
      const updatedMessages = allMessages.filter(msg => msg.$id !== messageId);
      setAllMessages(updatedMessages);
      await localStorageService.saveChats(updatedMessages);
    } catch (error) {
      console.error('Delete message error:', error);
      throw error;
    }
  };

  // Manual refresh function
  const refreshMessages = () => {
    if (user) {
      loadUserMessages();
    }
  };

  return (
    <ChatContext.Provider
      value={{
        allMessages,
        allUsers,
        chatList: getChatList(),
        searchResults,
        loading,
        handleSearch,
        getChatMessages,
        sendMessage: sendNewMessage,
        deleteMessage: deleteMessageById,
        refreshMessages, // Added manual refresh
        lastUpdate: new Date() // Track last update time
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);