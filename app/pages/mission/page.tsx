import React from 'react'

const MissionPage = () => {
  return (
    <div>
        <p className='md:text-5xl text-2xl font-thin text-[#bdbdbd]'>Main Focus/Mission Statement</p>
        <ul className='grid grid-cols-1 md:grid-cols-2 md:gap-40 gap-10 mt-16'>
            <li className='flex flex-row gap-8 items-center'>
                <span className='text-9xl text-[#f2f2f2] font-bold'>
                    1
                </span> 
                 <p className='leading-relaxed'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga est deserunt vel atque ullam ullam atwuq yust elit! </p>
            </li>
          <li className='flex flex-row gap-8 items-center'>
            <span className='text-9xl text-[#f2f2f2] font-bold'>
                2
            </span>
            <p className='leading-relaxed'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere recusandae amet tenetur ducimus dignissimos, dolores reiciendis cumque assumenda deserunt.</p>
          </li>
        </ul>
    </div>
  )
}

export default MissionPage