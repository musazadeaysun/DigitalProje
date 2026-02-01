import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { GrLinkNext } from 'react-icons/gr'

const ProjectsPage = () => {
  return (
    <div>
   <p className='md:text-5xl text-2xl font-thin text-[#bdbdbd] my-15'>Our Projects</p>
   <div className='grid grid-cols-1 md:grid-cols-2 md:gap-7 gap-2'>
<div className='relative'>
    <Image src={"/images/our-project/1.png"} alt='project1' width={570} height={260}/>
    <div className='absolute inset-0 flex bg-black/60  px-14 flex-col justify-center gap-4'>
        <span className='text-white text-3xl md:text-5xl drop-shadow-xl'>Sample <br /> Project</span>
        <Link href={"/"} className='text-white flex items-center gap-3'>View More <GrLinkNext /></Link>
    </div>
</div>
<div>
       <Image src={"/images/our-project/2.png"} alt='project1' width={570} height={260}/>
</div>
   </div>
   
   <div className='grid grid-cols-1 md:grid-cols-3 gap-2 my-2'>
 <div className='w-full h-44 relative'>
    <Image
      src={"/images/our-project/3.png"}
      alt='project3'
      fill
      style={{ objectFit: 'cover' }}
    />
    </div>
 <div className='w-full h-44 relative'>
    <Image
      src={"/images/our-project/4.png"}
      alt='project3'
      fill
      style={{ objectFit: 'cover' }}
    />
    </div>
 <div className='w-full h-44 relative'>
    <Image
      src={"/images/our-project/5.png"}
      alt='project3'
      fill
      style={{ objectFit: 'cover' }}
    />
    </div>
   </div>
   <div className='items-end flex justify-end'>
      <Link href={"/"} className='bg-[#333333] text-white font-thin py-4 px-8 items-center flex' >ALL PROJECTS<GrLinkNext /></Link>
   </div>
  
    </div>
  )
}

export default ProjectsPage