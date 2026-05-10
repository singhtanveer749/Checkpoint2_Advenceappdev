import React, { useEffect, useState } from 'react';
import { getAllNotes } from '../db/IndexedDB';

/**
 * Component for retrieving and displaying all notes.
 * @param {Object} props - Component props.
 * @param {number} props.refreshTrigger - A prop that triggers a re-fetch when changed.
 */
const GetNotes = ({ refreshTrigger }) => {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotes = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Call the IndexedDB getAllNotes function
      const fetchedNotes = await getAllNotes();
      
      // Sort notes by timestamp (newest first)
      const sortedNotes = fetchedNotes.sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
      );
      
      setNotes(sortedNotes);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
      setError('Could not load notes. Please check your browser storage.');
    } finally {
      setIsLoading(false);
    }
  };

  // Re-fetch notes when the component mounts or when refreshTrigger changes
  useEffect(() => {
    fetchNotes();
  }, [refreshTrigger]);

  if (isLoading) {
    return <div className="notes-loading">Loading notes...</div>;
  }

  if (error) {
    return <div className="notes-error">{error}</div>;
  }

  return (
    <div className="notes-list-container">
      <h2>Your Notes</h2>
      {notes.length === 0 ? (
        <p className="no-notes-msg">No notes found. Add one above!</p>
      ) : (
        <ul className="notes-list">
          {notes.map((note) => (
            <li key={note.id} className="note-item">
              <div className="note-content">{note.text}</div>
              <div className="note-timestamp">
                {new Date(note.timestamp).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GetNotes;
