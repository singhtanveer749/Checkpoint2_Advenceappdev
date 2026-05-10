import React, { useState } from 'react';
import { addNote } from '../db/IndexedDB';

/**
 * Component for adding new notes.
 * @param {Object} props - Component props.
 * @param {Function} props.onNoteAdded - Callback function triggered when a note is successfully added.
 */
const AddNotes = ({ onNoteAdded }) => {
  const [noteText, setNoteText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Prevent adding empty notes
    if (!noteText.trim()) return;

    try {
      setIsSubmitting(true);
      
      const newNote = {
        text: noteText,
        timestamp: new Date().toISOString()
      };

      // Call the IndexedDB addNote function
      await addNote(newNote);
      
      // Clear the input field
      setNoteText('');
      
      // Notify parent component to refresh the list
      if (onNoteAdded) {
        onNoteAdded();
      }
    } catch (error) {
      console.error('Failed to add note:', error);
      alert('Failed to save the note. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-note-container">
      <h2>Add a New Note</h2>
      <form onSubmit={handleSubmit} className="add-note-form">
        <input
          type="text"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Enter your note here..."
          disabled={isSubmitting}
          className="note-input"
        />
        <button type="submit" disabled={isSubmitting || !noteText.trim()} className="add-button">
          {isSubmitting ? 'Adding...' : 'Add Note'}
        </button>
      </form>
    </div>
  );
};

export default AddNotes;
