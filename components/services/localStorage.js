import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER_DATA: 'user_data',
  CHATS: 'user_chats',
  MESSAGES: 'chat_messages_',
  USERS: 'all_users'
};

export const localStorageService = {
  // User data
  saveUserData: async (userData) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
    } catch (error) {
      console.error('Save user data error:', error);
    }
  },

  getUserData: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Get user data error:', error);
      return null;
    }
  },

  // Chats
  saveChats: async (chats) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
    } catch (error) {
      console.error('Save chats error:', error);
    }
  },

  getChats: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.CHATS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Get chats error:', error);
      return [];
    }
  },

  // Messages
  saveChatMessages: async (chatId, messages) => {
    try {
      await AsyncStorage.setItem(
        `${STORAGE_KEYS.MESSAGES}${chatId}`,
        JSON.stringify(messages)
      );
    } catch (error) {
      console.error('Save messages error:', error);
    }
  },

  getChatMessages: async (chatId) => {
    try {
      const data = await AsyncStorage.getItem(`${STORAGE_KEYS.MESSAGES}${chatId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Get messages error:', error);
      return [];
    }
  },

  // All users
  saveAllUsers: async (users) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch (error) {
      console.error('Save users error:', error);
    }
  },

  getAllUsers: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Get users error:', error);
      return [];
    }
  },

  // Clear all data
  clearAllData: async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER_DATA,
        STORAGE_KEYS.CHATS,
        STORAGE_KEYS.USERS
      ]);
    } catch (error) {
      console.error('Clear storage error:', error);
    }
  }
};