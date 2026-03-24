import React from 'react'

const Card = (props) => {
  return (
      <div className="card size-65 bg-blue-400 rounded-2xl overflow-hidden">
        <img src={props.dl_url} alt=""
        className='w-full h-[90%] object-center object-cover' />
        <p>{props.author}</p>
      </div>
  )
}

export default Card