import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function CenterItem({ delay }) {
  return (
    <div className="grid" data-aos="fade-up" data-aos-delay={delay}>
      <div className="relative bg-secondary w-full h-50 rounded-t-md">
        <Image
          src="/images/formations/football.jpg"
          width={300}
          height={300}
          alt="icon1"
          className="w-full h-full object-cover rounded-t-md"
        />
        <div className="absolute bottom-0 ml-5 bg-primary p-2 text-white font-medium rounded-t-sm">
          Sport - Football
        </div>
      </div>
      <div className="grid space-y-3 px-4 py-5 border-b-2 border-r-2 border-l-2 border-border rounded-b-md w-full">
        <div className="grid space-y-1">
          <h5 className="text-md font-semibold truncate">Awati FC</h5>
          <Link
            href="#"
            className="flex gap-1 text-xs items-start justify-start"
          >
            <MapPin className="h-4 w-3 text-primary" />{" "}
            <span className="leading-tight flex-1 line-clamp-1">
              Côte d'Ivoire
            </span>
          </Link>
        </div>
        <p className="line-clamp-4">
          We help companies develop powerful corporate social responsablity,
          grantmaking, and employee engagement strategies.
        </p>
      </div>
    </div>
  );
}
