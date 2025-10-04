import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import authorAvatar from "@/assets/author-avatar.jpg";
import { MessageCircle } from "lucide-react";

const AuthorProfile = () => {
  return (
    <section className="border-t border-border bg-secondary/30 py-16">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center gap-6 text-center">
            <img
              src={authorAvatar}
              alt="Ása Steinars"
              className="h-28 w-28 rounded-full object-cover ring-4 ring-background shadow-lg"
            />
            
            <div>
              <h2 className="mb-2 text-2xl font-bold">Ása Steinars</h2>
              <p className="text-muted-foreground">Travel Business</p>
            </div>

            <div className="flex gap-2">
              <Badge variant="secondary" className="rounded-full">
                Iceland
              </Badge>
              <Badge variant="secondary" className="rounded-full">
                Norway
              </Badge>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Ása Steinars is an adventure photographer and videographer from Iceland. Growing up
              in the north, surrounded by extreme landscapes and forever changing weather has given
              her a tight bond to nature and its forces. This you can clearly see in her
              photography. She works as a full time content creator, helping people to travel
              Iceland like she does. She has a total following of almost 2 million across her
              social media platforms.
            </p>

            <div className="flex gap-3">
              <Button variant="outline" size="lg" className="rounded-xl">
                <MessageCircle className="mr-2 h-4 w-4" />
                Message
              </Button>
              <Button size="lg" className="rounded-xl">
                Storefront
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              Joined in April 2022
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorProfile;
