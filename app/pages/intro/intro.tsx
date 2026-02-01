import Image from "next/image";
import Link from "next/link";
import React from 'react'
import { GrLinkNext } from "react-icons/gr";

const IntroPage = () => {
  return (
    <div className="flex gap-25 items-center justify-center">
        <div className="md:text-5xl text-2xl">
            <p className="text-[#bdbdbd] py-2">PROJECT</p>
            <p className="font-semibold">Lorum</p>
        </div>
        <div className="relative inline-block">
           <Image src="/images/hero/Rectangle 6.png" alt="rectangle" width={705} height={748} />
<Link href={"/"}  className="absolute bottom-0 left-0 flex items-center gap-2 bg-white text-black px-5 py-3">View Project  <GrLinkNext/> </Link> 
        </div>
        
    </div>
  )
}

export default IntroPage