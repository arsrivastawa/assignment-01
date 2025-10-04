import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import activity1 from "@/assets/activity-1.jpg";
import activity2 from "@/assets/activity-2.jpg";
import activity3 from "@/assets/activity-3.jpg";

interface Recommendation {
  id: number;
  title: string;
  category: string;
  location: string;
  rating: number;
  image: string;
  description: string;
  price?: string;
}

const recommendations: Recommendation[] = [
  {
    id: 1,
    title: "Trolltunga Guided Hike",
    category: "Hike",
    location: "Odda, Hordaland",
    rating: 5,
    image: activity1,
    description: "Join us for an unforgettable hike to one of Norway's most iconic viewpoints.",
    price: "From €120",
  },
  {
    id: 2,
    title: "Northern Lights Tour",
    category: "Experience",
    location: "Tromsø",
    rating: 5,
    image: activity2,
    description: "Chase the magical Aurora Borealis in the Arctic wilderness.",
    price: "From €95",
  },
  {
    id: 3,
    title: "Fjord Kayaking",
    category: "Activity",
    location: "Geiranger",
    rating: 4.8,
    image: activity3,
    description: "Paddle through crystal-clear waters surrounded by towering mountains.",
    price: "From €75",
  },
];

const TopRecommendations = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
              Top Recommendations
            </h2>
            <Button variant="outline" className="rounded-xl">
              View All
            </Button>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Handpicked experiences that showcase the very best of Norway. Each recommendation is personally tested and approved.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((rec) => (
            <Card key={rec.id} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={rec.image}
                  alt={rec.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                  <Heart className="h-4 w-4" />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className="rounded-full">
                    {rec.category}
                  </Badge>
                  <div className="flex items-center gap-1 ml-auto">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{rec.rating}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {rec.title}
                </h3>

                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4" />
                  <span>{rec.location}</span>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {rec.description}
                </p>

                {rec.price && (
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-sm font-medium">{rec.price}</span>
                    <Button size="sm" className="rounded-xl">
                      Book Now
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRecommendations;
