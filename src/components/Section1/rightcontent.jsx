import React from 'react'
import Rightcard from './Rightcard'

const rightcontent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 overflow-x-auto flex flex-nowrap gap-10 p-6'>
      {(props.users || []).map((user, idx) => {
        return <Rightcard color={user.color} key={idx} id={idx} img={user.img} tag={user.tag} />
      })}
    </div>
  )
}

export default rightcontent
