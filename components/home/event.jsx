import { Plus } from "lucide-react";
import React from "react";
import Button from "../ui/button";
import EventItem from "../event-item";

export default function EventHome() {
  return (
    <div className="py-20 px-10 md:py-30 md:px-20 bg-secondary grid grid-cols-1 md:grid-cols-2 gap-8">
      <div
        className="flex flex-col gap-15 justify-center"
        data-aos="fade-right"
      >
        <div className="space-y-3">
          <h4 className="font-medium text-md uppercase">UPCOMING EVENTS</h4>
          <h1 className="font-bold text-lg">
            Ready to Join Our Latest Upcoming Events
          </h1>
          <p className="text-md">
            Join the community to give education for the childrens and together
            make them educated for their lives. We help companies develop
            powerful corporate. Every man must decide whether he will walk in
            the light of creative altruism or in the darkmess.
          </p>
        </div>
        <div>
          <Button className="font-medium">
            <Plus className="w-4" />
            Découvrir plus
          </Button>
        </div>
      </div>
      <div className="grid md:grid-cols-2 md:gap-2 gap-4" data-aos="fade-left">
        <div className="grid grid-cols-1 md:gap-2 gap-4">
          <EventItem />
          <EventItem />
        </div>
        <div className="grid md:grid-cols-1 md:gap-2 gap-4 self-start md:-mt-10">
          <EventItem />
          <EventItem />
        </div>
      </div>
    </div>
  );
}
