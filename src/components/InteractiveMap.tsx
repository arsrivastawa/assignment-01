import { useEffect, useState, useRef } from "react";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, X } from "lucide-react";

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Location {
  id: number;
  name: string;
  category: string;
  coordinates: [number, number];
  description: string;
  image?: string;
}

const locations: Location[] = [
  {
    id: 1,
    name: "Trolltunga",
    category: "Hike",
    coordinates: [60.124, 6.74],
    description: "Iconic cliff jutting horizontally out from the mountain, about 2,000 feet above Lake Ringedalsvatnet.",
  },
  {
    id: 2,
    name: "Preikestolen",
    category: "Hike",
    coordinates: [58.9864, 6.1904],
    description: "Massive cliff 604 meters above Lysefjorden. One of Norway's most visited natural attractions.",
  },
  {
    id: 3,
    name: "Lofoten Islands",
    category: "Sightseeing",
    coordinates: [68.2, 13.8],
    description: "Arctic archipelago known for dramatic scenery, with peaks like Svolværgeita pinnacle jutting up into the sky.",
  },
  {
    id: 4,
    name: "Geirangerfjord",
    category: "Sightseeing",
    coordinates: [62.1, 7.2],
    description: "15-kilometer-long branch of the Storfjorden, known for its stunning waterfalls and surrounding mountains.",
  },
  {
    id: 5,
    name: "Atlantic Road",
    category: "Activity",
    coordinates: [63.0155, 7.3528],
    description: "Scenic road that runs through an archipelago, connecting the island of Averøy with the mainland.",
  },
  {
    id: 6,
    name: "Bergen",
    category: "City",
    coordinates: [60.3913, 5.3221],
    description: "Charming city surrounded by mountains and fjords, famous for its colorful wooden houses at Bryggen wharf.",
  },
  {
    id: 7,
    name: "Tromsø",
    category: "City",
    coordinates: [69.6492, 18.9553],
    description: "Gateway to the Arctic, perfect for viewing the Northern Lights and experiencing the midnight sun.",
  },
];

const createCustomIcon = (category: string) => {
  const colors: Record<string, string> = {
    Hike: "#10b981",
    Sightseeing: "#06b6d4",
    Activity: "#f59e0b",
    City: "#8b5cf6",
  };

  const color = colors[category] || "#06b6d4";

  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform: rotate(45deg);">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const InteractiveMap = () => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = L.map(mapRef.current, {
      center: [65, 12],
      zoom: 5,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Add markers
    locations.forEach((location) => {
      const marker = L.marker(location.coordinates, {
        icon: createCustomIcon(location.category),
      }).addTo(map);

      marker.on('click', () => {
        setSelectedLocation(location);
      });
    });

    return () => {
      map.remove();
    };
  }, []);

  return (
    <section className="border-t border-border bg-secondary/30 py-16">
      <div className="container mx-auto px-6">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight lg:text-4xl">
            Access My Local Secrets
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Get an interactive, playful, and easy-to-navigate map that you can personalize by
            adding and favoriting spots, then filter to see only what matters to you.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl shadow-lg" style={{ height: "600px" }}>
              <div ref={mapRef} className="rounded-2xl" style={{ height: "600px", width: "100%", zIndex: 0 }} />
            </div>
          </div>

          <div className="lg:col-span-1">
            {selectedLocation ? (
              <Card className="p-6 relative">
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="absolute right-4 top-4 rounded-lg p-1 hover:bg-secondary transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <Badge variant="secondary" className="mb-4">
                  {selectedLocation.category}
                </Badge>
                <h3 className="text-2xl font-bold mb-4">{selectedLocation.name}</h3>
                <p className="text-muted-foreground mb-4">{selectedLocation.description}</p>
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>
                    {selectedLocation.coordinates[0].toFixed(4)}, {selectedLocation.coordinates[1].toFixed(4)}
                  </span>
                </div>
              </Card>
            ) : (
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Click a marker to explore</h3>
                <div className="space-y-3">
                  {locations.map((location) => (
                    <button
                      key={location.id}
                      onClick={() => setSelectedLocation(location)}
                      className="w-full text-left p-3 rounded-lg hover:bg-secondary/50 transition-colors border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="text-xs">
                          {location.category}
                        </Badge>
                        <span className="font-medium">{location.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;
