import React from "react";
import Button from "../ui/button";
import { Phone, User } from "lucide-react";
import TitleContent from "../title-content";

export default function Separate() {
  return (
    <div className="bg-[url('/images/separate.jpg')] bg-cover bg-center bg-no-repeat bg-blend-lighten bg-[rgba(145,85,85,0.5)] grid place-items-center space-y-10 px-10 py-10 md:py-20 md:px-20 text-white">
      <TitleContent
        subtitle={"BECOME A MEMBER"}
        title={"Join Your Hand with Us For A Better Life And Future"}
      />
      <div className="flex gap-5" data-aos="fade-up">
        <Button className="font-medium">
          <User className="w-4" />
          Devenir membre
        </Button>
        <Button className="!text-foreground bg-white font-medium hover:bg-foreground hover:!text-white">
          <Phone className="w-4" />
          Nous contacter
        </Button>
      </div>
    </div>
  );
}
