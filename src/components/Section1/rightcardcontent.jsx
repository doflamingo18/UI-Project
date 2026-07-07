import React from 'react'
import 'remixicon/fonts/remixicon.css'

const rightcardcontent = (props) => {
  return (
    <div className='absolute inset-0 flex flex-col justify-between p-8'>
      <h2 className='bg-white h-12 w-12 flex justify-center items-center rounded-full text-xl font-semibold'>{props.id + 1}</h2>
      <div>
        <p className='text-lg leading-relaxed text-white mb-10'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cumque, non a expedita animi odio rem.</p>
      </div>
      <div>
        <button style={{ backgroundColor: props.color }} className='text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
        <button style={{ backgroundColor: props.color }} className='text-white font-medium px-3 py-2 rounded-full' aria-label='View more'>
          <svg className='h-4 w-4' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
            <path d='M5 12h14' />
            <path d='m13 6 6 6-6 6' />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default rightcardcontent
