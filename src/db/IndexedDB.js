// Database Configuration
const DB_NAME = 'NotesDB';
const DB_VERSION = 1;
const STORE_NAME = 'notes';

/**
 * Open the IndexedDB connection and create the object store if it doesn't exist.
 * @returns {Promise<IDBDatabase>} A promise that resolves with the database instance.
 */
export const openDB = () => {
  return new Promise((resolve, reject) => {
    // Open a connection to the database
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    // This event is triggered when the database version changes or is created for the first time
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      
      // Create the object store if it doesn't exist
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        // We use 'id' as the key path, and it will auto-increment
        db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
        console.log(`Object store '${STORE_NAME}' created.`);
      }
    };

    // Handle successful database opening
    request.onsuccess = (event) => {
      resolve(event.target.result);
    };

    // Handle database opening errors
    request.onerror = (event) => {
      console.error('IndexedDB error:', event.target.error);
      reject(event.target.error);
    };
  });
};

/**
 * Add a new note to the IndexedDB.
 * @param {Object} note - The note object to add.
 * @returns {Promise<number>} A promise that resolves with the ID of the newly added note.
 */
export const addNote = async (note) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    // Create a new transaction with readwrite access
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    // Add the note to the store
    const request = store.add(note);

    request.onsuccess = (event) => {
      resolve(event.target.result);
    };

    request.onerror = (event) => {
      console.error('Error adding note:', event.target.error);
      reject(event.target.error);
    };
  });
};

/**
 * Retrieve all notes from the IndexedDB.
 * @returns {Promise<Array>} A promise that resolves with an array of all notes.
 */
export const getAllNotes = async () => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    // Create a new transaction with readonly access
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);

    // Get all records from the store
    const request = store.getAll();

    request.onsuccess = (event) => {
      resolve(event.target.result);
    };

    request.onerror = (event) => {
      console.error('Error fetching notes:', event.target.error);
      reject(event.target.error);
    };
  });
};
