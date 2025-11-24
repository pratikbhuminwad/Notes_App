import React , { useState } from 'react'

const AddNotes = ({setNotes, notes}) => {

  const [title , setTitle] = useState ('');
  const [description, setdescription] = useState ('');

  console.log("Title:", title)
  console.log("Description:", description)

  const handleAddNotes = () => {
    const Note = {
      "title" : title,
      "description" : description
    }

    setNotes([...notes , Note]);
  }

   console.log(notes);

  return (
    <div>
        <div className='flex flex-col justify-center border gap-4 rounded-2xl my-10 w-96 mx-auto mt-10 p-8 bg-white shadow-xl'> 
            <input 
            type='text'
            id='title'
            placeholder='Enter the title of the notes...'
            className='border rounded-sm bg-white p-2 focus:ring-2 focus:ring-blue-400 outline-none'
            onChange={(e)=>setTitle(e.target.value)} 
            />

            <textarea 
            type='text'
            id='description'
            placeholder='Enter the description of the note...'
            className='border rounded-sm bg-white p-2 h-28 focus:ring-2 focus:ring-blue-400 outline-none'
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

export default AddNotes
