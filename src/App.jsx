import React ,{ useState } from 'react';
import './App.css';
import AddNotes from './components/AddNotes';
import AllNotes from './components/AllNotes' ;

function App() {

  const [notes, setNotes] = useState([]);

  return (
    <div className="min-h-screen w-full bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <AddNotes setNotes={setNotes} notes={notes}/>
        <hr className="my-8 border-gray-300"/>
        <AllNotes notes={notes}/>
      </div>
    </div>
  )
}

export default App
