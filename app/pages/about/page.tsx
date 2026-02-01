import Image from "next/image";
import Link from "next/link";
import React from "react";
import { GrLinkNext } from "react-icons/gr";

const AboutPage = () => {
  return (
    <div className="flex  items-center md:my-30 my-10 md:py-8 py-3 justify-center gap-16  bg-[#fbfbfb] px-20 ">
      {/* picture */}
      <div className="flex gap-6 ">
        <div className=" flex-col gap-6 md:block hidden">
          <Image
            src="/images/about/1.png"
            alt="about"
            width={270}
            height={265}
          />
          <Image
            src="/images/about/3.png"
            alt="about"
            width={270}
            height={170}
          />
        </div>

        <Image src="/images/about/2.png" alt="about" width={270} height={350} />
      </div>
      {/* about */}
      <div className="max-w-md  flex flex-col font-thin">
        <p className="md:text-5xl text-4xl text-[#bdbdbd] my-5">About</p>
        <p className="text-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
          odio a commodi veniam rerum exercitationem qui nostrum sit nemo
          praesentium debitis molestiae deleniti suscipit saepe tempore quae id
          doloremque, officiis dolores ab, quisquam voluptates vitae temporibus
          nulla. Non, cum ipsum Lorem ipsum, dolor sit amet consectetur
          adipisicing elit. Quas impedit, debitis dolores nesciunt sunt
          laboriosam non repellat exercitationem ut inventore!.
        </p>
        <Link href={"/"} className="bg-white flex items-center self-start my-5 gap-3 px-14 py-4">
          READ MORE<GrLinkNext />
        </Link>
      </div>
    </div>
  );
};

export default AboutPage;
