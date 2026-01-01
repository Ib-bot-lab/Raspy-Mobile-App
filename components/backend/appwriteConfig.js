import { Client, Account, Databases, Query, ID } from 'appwrite';

const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject('68e9673a002ae85be098');

export const account = new Account(client);
export const databases = new Databases(client);
export { ID, Query };

// Database and Collection IDs
export const DATABASE_ID = '68e967b50012633e7777';
export const USERS_COLLECTION_ID = 'chats';
export const CHATS_COLLECTION_ID = 'messages';
export const MESSAGES_COLLECTION_ID = 'users';

