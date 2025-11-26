import React, { useState } from 'react';

const Card = ({ note, deleteNote , editNote }) => {

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);
  

  return (
    <div >

      <div>
        {isEditing ? (
          <div>
            <input
              value={title}
              onChange={(e)=>setTitle(e.target.value)}
              className="border-2 border-gray-200 p-2 rounded-lg w-full outline-none"
            />
            <textarea
              value={description}
              onChange={(e)=>setDescription(e.target.value)}
              className=" border-2 border-gray-200 rounded-lg w-full mt-2 outline-none"
            />
          </div>
        ) : (
          <div>
            <h2 className='text-xl font-bold text-gray-800'>{note?.title}</h2>
            <p className='text-gray-600 mt-2'>{note?.description}</p>
          </div>
        )}
      </div>

      <div>
        {isEditing ? (
          <div className='flex justify-end mt-4 gap-4'>
            <button
              onClick={()=> {
                editNote(note.noteId , title , description);
                setIsEditing(false);
              }}
              className='text-white bg-blue-500 hover:bg-blue-600 rounded-lg text-sm px-4 py-2.5'
            >
              Save
            </button>

            <button
              onClick={()=> setIsEditing(false)}
              className='text-white bg-red-500 hover:bg-red-600 rounded-lg text-sm px-4 py-2.5'
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className='flex justify-end mt-4 gap-4'>
            <button
              onClick={() => setIsEditing(true)}
              className='text-white bg-green-500 hover:bg-green-600 rounded-lg text-sm px-4 py-2.5'
            >
              Edit Note
            </button>

            <button
              onClick={() => deleteNote(note.noteId)}
              className='text-white bg-red-500 hover:bg-red-600 rounded-lg text-sm px-4 py-2.5'
            >
              Delete Note
            </button>
          </div>
        )}
      </div>

    </div>
  )
}

export default Card;
