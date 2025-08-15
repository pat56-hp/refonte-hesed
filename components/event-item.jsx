import { ChevronRight, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function EventItem({ image, title }) {
  return (
    <div className="grid">
      <div className="relative bg-secondary w-full h-50 rounded-t-md !m-0">
        <Image
          src="/images/formations/football.jpg"
          width={300}
          height={300}
          loading="lazy"
          alt="icon1"
          className="w-full h-full object-cover rounded-t-md group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-0 ml-5 bg-primary p-2 text-white font-medium rounded-t-sm">
          10 mars 2024
        </div>
      </div>
      <div className="bg-background grid space-y-3 px-4 py-5 border-b-2 border-r-2 border-l-2 border-border rounded-b-md w-full">
        <div className="grid space-y-1">
          <div className="grid grid-cols-2">
            <div className="flex space-x-1">
              <Clock className="text-primary h-4 w-3" />
              <span className="leading-tight flex-1 line-clamp-1">8:00</span>
            </div>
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
          <h5 className="text-md font-semibold truncate">
            Talent pour une cause
          </h5>
        </div>
        <Link href="#" className="flex items-center text-primary font-semiBold">
          Lire plus <ChevronRight className="h-4" />
        </Link>
      </div>
    </div>
  );
}
