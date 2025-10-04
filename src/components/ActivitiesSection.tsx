import { Button } from "@/components/ui/button";
import ActivityCard from "./ActivityCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import activity1 from "@/assets/activity-1.jpg";
import activity2 from "@/assets/activity-2.jpg";
import activity3 from "@/assets/activity-3.jpg";
import activity4 from "@/assets/activity-4.jpg";
import activity5 from "@/assets/activity-5.jpg";

const activities = [
  {
    image: activity1,
    category: "Sightseeing",
    title: "One of my favorite spots",
  },
  {
    image: activity2,
    category: "Sightseeing",
    title: "Swing with amazing views",
  },
  {
    image: activity3,
    category: "Hike",
    title: "Beautiful view point",
  },
  {
    image: activity4,
    category: "Activity",
    title: "Kayak is a must",
  },
  {
    image: activity5,
    category: "Sightseeing",
    title: "Walk around a beautiful old fishing town",
  },
];

const ActivitiesSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <div className="mb-4">
            <span className="text-xl font-bold">161 things to do</span>
          </div>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Get a curated list of all the best things to do with exact location, detailed info and
            inspiring content
          </p>
          <Button variant="outline" size="lg" className="mt-6 rounded-xl">
            Preview
          </Button>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {activities.map((activity, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <ActivityCard {...activity} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0" />
          <CarouselNext className="right-0" />
        </Carousel>
      </div>
    </section>
  );
};

export default ActivitiesSection;
