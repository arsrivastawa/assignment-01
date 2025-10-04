import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-norway.jpg";
import authorAvatar from "@/assets/author-avatar.jpg";

const HeroSection = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
        {/* Hero Image */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
          <img
            src={heroImage}
            alt="Norwegian fjord landscape"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Guide Info */}
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">
              Norway Guide
            </h1>
            
            <div className="flex items-center gap-3 mb-4">
              <img
                src={authorAvatar}
                alt="Ása Steinars"
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-muted-foreground">
                Guide by Ása Steinars
              </span>
            </div>

            <div className="flex gap-2 mb-6">
              <Badge variant="secondary" className="rounded-full">
                Norway
              </Badge>
              <Badge variant="default" className="rounded-full bg-primary text-primary-foreground">
                New
              </Badge>
            </div>

            <div className="space-y-4 text-muted-foreground">
              <p>
                Norway is my second home. I was born in Norway and I lived there until I was 7
                years old. I often come back and I love this country almost as much as Iceland.
                Last summer I spent 3 months on the road with my van exploring everything from
                the south tip up to Lofoten.
              </p>
              <p>
                This guide is my best tips for Norway to make sure you get the most out of your
                trip. It's focused around the fjords in the west and Lofoten in the north. In my
                opinion, it's the best areas to explore in Norway.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">Guide by Ása Steinars</p>
            <p className="text-sm text-muted-foreground">Made in English</p>
            <img
              src={authorAvatar}
              alt="Ása Steinars"
              className="h-12 w-12 rounded-full object-cover"
            />
          </div>

          <div className="flex gap-3">
            <Button variant="outline" size="lg" className="flex-1 rounded-xl">
              Preview
            </Button>
            <Button size="lg" className="flex-1 rounded-xl">
              Get Access
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
