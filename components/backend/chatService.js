import { databases, ID, Query, DATABASE_ID, USERS_COLLECTION_ID, MESSAGES_COLLECTION_ID } from './appwriteConfig';

// Get all users for search
export const getAllUsers = async () => {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      USERS_COLLECTION_ID
    );
    return response.documents;
  } catch (error) {
    console.error('Get users error:', error);
    return [];
  }
};

// Search users locally (no API call needed)
export const searchUsers = (searchTerm, allUsers) => {
  const cleanSearchTerm = searchTerm.trim().toLowerCase();
  
  if (!cleanSearchTerm) {
    return [];
  }

  return allUsers.filter(user =>
    user.name?.toLowerCase().includes(cleanSearchTerm) ||
    user.phone?.includes(searchTerm)
  );
};

// Get all messages for a user (both sent and received)
export const getUserMessages = async (userPhone) => {
  try {
    const sentMessages = await databases.listDocuments(
      DATABASE_ID,
      MESSAGES_COLLECTION_ID,
      [Query.equal('senderPhone', userPhone)]
    );

    const receivedMessages = await databases.listDocuments(
      DATABASE_ID,
      MESSAGES_COLLECTION_ID,
      [Query.equal('receiverPhone', userPhone)]
    );

    // Combine all messages
    const allMessages = [
      ...sentMessages.documents,
      ...receivedMessages.documents
    ];

    return allMessages;
  } catch (error) {
    console.error('Get user messages error:', error);
    return [];
  }
};

// Send a message
export const sendMessage = async (senderPhone, receiverPhone, messageText) => {
  try {
    const message = await databases.createDocument(
      DATABASE_ID,
      MESSAGES_COLLECTION_ID,
      ID.unique(),
      {
        senderPhone: senderPhone,
        receiverPhone: receiverPhone,
        message: messageText,
        timestamp: new Date().toISOString(),
        messageId: ID.unique()
      }
    );

    return message;
  } catch (error) {
    console.error('Send message error:', error);
    throw error;
  }
};

// Delete a message
export const deleteMessage = async (messageId) => {
  try {
    await databases.deleteDocument(
      DATABASE_ID,
      MESSAGES_COLLECTION_ID,
      messageId
    );
  } catch (error) {
    console.error('Delete message error:', error);
    throw error;
  }
};