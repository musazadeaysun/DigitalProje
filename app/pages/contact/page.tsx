import React from "react";
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { GrLinkNext } from "react-icons/gr";
const ContactUs = () => {
  return (
    <div className="my-10">
      <p className="text-5xl text-[#bdbdbd] font-thin">Contact US</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* contact */}
        <div>
 <FieldGroup className="gap-1">
      <Field >
        <FieldLabel htmlFor="fieldgroup-name" ></FieldLabel>
        <Input id="fieldgroup-name" className=" bg-[#333333]/15" placeholder="Name" />
      </Field>
      <Field>
            <FieldLabel htmlFor="form-phone"></FieldLabel>
            <Input id="form-phone" type="tel" placeholder="Phone Number" className=" bg-[#333333]/15" />
          </Field>
      <Field>
        <FieldLabel htmlFor="fieldgroup-email"></FieldLabel>
        <Input
          id="fieldgroup-email"
          type="email"
          placeholder="E-mail"
          className=" bg-[#333333]/15"
        />
         <Textarea placeholder="Message" className=" bg-[#333333]/15"  />
      </Field>
      <Field orientation="horizontal">
        <Button type="submit" className="bg-[#333333] text-white my-10 py-6">SEND EMAIL <GrLinkNext /></Button>
      </Field>
    </FieldGroup>
   
        </div>
        {/* image */}
        <div>
          <Image src={"/images/contact-us/1.png"} alt="contact-us" width={750} height={360}/>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
