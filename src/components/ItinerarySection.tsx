import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";

const ItinerarySection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight lg:text-4xl">
            Build Itinerary with my Spots
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Start with a pre-made itinerary as a template, or build your own from scratch by using
            all the listed things to do and adding your own
          </p>
          <Button variant="outline" size="lg" className="mt-6 rounded-xl">
            Preview
          </Button>
        </div>

        <div className="mx-auto max-w-2xl">
          <Card className="overflow-hidden rounded-2xl p-6 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">8 days</span>
                </div>
                <h3 className="mb-2 text-xl font-bold">Lofoten Road Trip</h3>
                <p className="text-muted-foreground">
                  Explore the stunning archipelago of Lofoten with this expertly curated 8-day
                  itinerary covering the best spots in the region.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ItinerarySection;
