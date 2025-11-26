import React , { useState } from 'react';

const AddNotes = ({ setNotes, notes }) => {

  const [title , setTitle] = useState('');
  const [description, setdescription] = useState('');

  console.log("Title:", title)
  console.log("Description:", description)

  const handleAddNotes = () => {
    const Note = {
      "noteId" : Date.now(),
      "title" : title,
      "description" : description
    }

    console.log("Notes :", Note);

    setNotes([...notes , Note]);

    setTitle("");
    setdescription("");
  }

  console.log(notes);

  return (
    <div>
      <div className='flex flex-col justify-center border border-gray-200 gap-4 rounded-lg my-10 w-96 mx-auto mt-10 p-8 bg-violet-200 shadow-xl'>
        
        <input
          type='text'
          id='title'
          value={title}
          placeholder='Enter the title of the notes...'
          className='border border-gray-200 rounded-sm bg-white p-2  outline-none'
          onChange={(e)=>setTitle(e.target.value)}
        />

        <textarea
          id='description'
          value={description}
          placeholder='Enter the description of the note...'
          className='border border-gray-200 rounded-sm bg-white p-2 h-18  outline-none'
          onChange={(e)=>setdescription(e.target.value)}
        />

        <button
          onClick={handleAddNotes}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow"
        >
          Save Note
        </button>

      </div>
    </div>
  )
}

export default AddNotes;
