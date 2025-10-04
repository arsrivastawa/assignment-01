import { Button } from "@/components/ui/button";
import mapImage from "@/assets/norway-map.jpg";
import { Maximize2 } from "lucide-react";

const MapSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight lg:text-4xl">
            Explore with my Map
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Get an interactive, playful, and easy-to-navigate map that you can personalize by
            adding and favoriting spots, then filter to see only what matters to you.
          </p>
          <Button variant="outline" size="lg" className="mt-6 rounded-xl">
            Preview
          </Button>
        </div>

        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <img
            src={mapImage}
            alt="Interactive map of Norway"
            className="h-full w-full object-cover"
          />
          <button className="absolute right-4 top-4 rounded-lg bg-white p-2 shadow-md hover:bg-secondary transition-colors">
            <Maximize2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
