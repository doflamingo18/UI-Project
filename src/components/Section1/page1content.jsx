import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'

const page1content = (props) => {
  return (
    <div className='flex h-[90vh] items-center justify-between pb-16 pt-10 px-18'>
      <Leftcontent />
      <Rightcontent users={props.Users} />
    </div>
  )
}

export default page1content
