import React from 'react';
import Card from './Card';

const AllNotes = ({ notes , setNotes }) => {

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.noteId !== id));
  }

  const editNote = (id, title, description) => {
    setNotes(
      notes.map(note => {
        if (note.noteId === id) {
          return { ...note, title: title, description: description }
        }
        return note;
      })
    );
  }

  return (
    <div className='max-w-5xl mx-auto mt-10 p-4'>
      <h1 className='text-2xl text-center font-bold mb-4 text-gray-700'>All Notes</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {notes.map((note) => {
          return (
            <div key={note.noteId} className='p-4 bg-white rounded-xl shadow-lg border hover:shadow-2xl transition'>
              <Card note={note} deleteNote={deleteNote} editNote={editNote} />
            </div>
          )
        })}
      </div>

    </div>
  )
}

export default AllNotes;
