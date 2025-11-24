import React from 'react'

const Card = ({note}) => {
  return (
    <div>
        <h2 className='text-xl font-bold text-gray-800'>{note?.title}</h2>
        <p className='text-gray-600 mt-2'>{note?.description}</p>
    </div>
  )
}

export default Card
