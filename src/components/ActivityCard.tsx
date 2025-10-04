import { Badge } from "@/components/ui/badge";

interface ActivityCardProps {
  image: string;
  category: string;
  title: string;
}

const ActivityCard = ({ image, category, title }: ActivityCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-md transition-all hover:shadow-xl cursor-pointer">
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <Badge
          variant="secondary"
          className="mb-2 bg-white/20 text-white backdrop-blur-sm border-white/30"
        >
          {category}
        </Badge>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
    </div>
  );
};

export default ActivityCard;
