import { Globe } from "lucide-react";

const GuideHeader = () => {
  return (
    <header className="border-b border-border bg-background">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <Globe className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">Rexby</span>
        </div>
        <button className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-secondary transition-colors">
          Log in
        </button>
      </div>
    </header>
  );
};

export default GuideHeader;
