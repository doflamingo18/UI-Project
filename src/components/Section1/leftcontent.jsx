import React from 'react'
import 'remixicon/fonts/remixicon.css'

const leftcontent = () => {
  return (
    <div className='flex flex-col justify-between h-full w-1/4'>
      <div className='p-5'>
        <h3 className='text-6xl font-bold mb-5'>Prospective<br /><span>Customer</span><br />Segmentation</h3>
        <p className='text-xl font-medium text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus sapiente placeat amet fuga ipsa cupiditate libero ducimus rem consectetur mollitia!</p>
      </div>
      <div className='text-9xl'>
        <svg className='h-16 w-16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
          <path d='M7 17L17 7' />
          <path d='M7 7h10v10' />
        </svg>
      </div>
    </div>
  )
}

export default leftcontent
