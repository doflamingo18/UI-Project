import React from 'react'
import Navbar from './Navbar'
import Page1content from './page1content'

const Section1 = (props) => {
  return (
    <div className='w-full h-screen'>
      <Navbar />
      <Page1content Users={props.Users} />
    </div>
  )
}

export default Section1
