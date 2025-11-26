import React , { useState } from 'react';
import './App.css';
import AddNotes from './components/AddNotes';
import AllNotes from './components/AllNotes';

function App() {

  const [notes, setNotes] = useState([]);

  return (
    <div className=" min-h-screen w-full bg-gray-100 p-6 " id='mainclass'>
      <div className="max-w-6xl mx-auto">

        <AddNotes setNotes={setNotes} notes={notes} />

        <hr className="my-8  border-2 border-gray-500"/>

        {notes.length === 0 && (
          <p className='text-center text-gray-500'>No notes available. please add note.</p>
        )}

        <AllNotes notes={notes} setNotes={setNotes} />

      </div>
    </div>
  )
}

export default App;
