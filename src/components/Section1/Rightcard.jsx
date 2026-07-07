import React from 'react'
import Rightcardcontent from './rightcardcontent'

const Rightcard = (props) => {
  return (
    <div className='h-full shrink-0 overflow-hidden relative w-80 rounded-4xl'>
          <img className='h-full w-full object-cover' src={props.img} alt="" />  
          <Rightcardcontent tag={props.tag} color={props.color} id={props.id}  />
    </div>
  )
}

export default Rightcard
