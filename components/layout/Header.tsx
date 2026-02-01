import Image from "next/image";
import { navigation } from "@/data/navigation";
import Link from "next/link";

export default function Header() {
  return <header>
    <div className="flex flex-row justify-center items-center md:gap-100 py-3">
              <Image src="/logo.png" alt="logo" height={39} width={67} />
    
         <nav>
        <ul className="flex flex-row md:gap-15 gap-5 ">
          {navigation.map((item) => (
            <li key={item.href} className="hover:text-blue-600">
             <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>

    </header>;
}
