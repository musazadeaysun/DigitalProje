import Image from "next/image";
// Data importları
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { navigation } from "@/data/navigation";
import { socialLinks } from "@/data/social";
import { contactInfo } from "@/data/contact";
import { CiLocationOn } from "react-icons/ci";
import { FaLinkedin, FaPhone } from "react-icons/fa6";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaInstagram, FaBehance, FaLinkedinIn } from "react-icons/fa6";

// Footer skeleton
export default function Footer() {
  return (
    <footer className="bg-[#2c2c2c]">
      <div className=" grid md:grid-cols-4 grid-cols-2 text-white max-w-6xl  mx-auto">
        <div className="my-14 md:block hidden">
          <Image src={"/logo.png"} alt="logo" width={180} height={200} />
        </div>
        {/* information */}
        <div className="md:my-14 mx-5">
          <p className="border-b border-white inline-block ">Information</p>
          <ul>
            {navigation.map((item, index) => (
              <li key={index} className="mb-2 my-3">
                <Link
                  href={item.href}
                  className="text-white hover:text-gray-300 font-bold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* contacts */}
        <div className="md:my-14 md:mx-15 mx-5">
          <p className="border-b border-white inline-block ">Contacts</p>
          <ul className="my-3 font-bold">
            <li className="mb-2">
              <p className="flex items-center gap-4">
                <FaPhone /> {contactInfo.phone}
              </p>
            </li>
            <li className="mb-2">
              <p className="flex items-center gap-4">
                <CiLocationOn /> {contactInfo.address}
              </p>
            </li>
            <li className="mb-2 ">
              <p className="flex items-center gap-4">
                <MdOutlineMailOutline /> {contactInfo.email}
              </p>
            </li>
          </ul>
        </div>
        {/* social media */}
        <div className="md:my-14 md:mx-22 mx-5">
          <p className="border-b border-white inline-block ">Social Media</p>
          <ul className="flex flex-row gap-7 py-3">
            {socialLinks.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.url}
                  className="text-white text-2xl hover:text-gray-300 "
                >
                  {item.platform === "Instagram" && <FaInstagram />}
                  {item.platform === "Behance" && <FaBehance />}
                  {item.platform === "LinkedIn" && <FaLinkedin />}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="justify-center items-center flex">
        &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
        reserved.
      </div>
    </footer>
  );
}
