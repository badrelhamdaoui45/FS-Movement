import { Swords } from "lucide-react";

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-2" aria-label="FS Movement Hub Home">
      <div className="rounded-md bg-primary p-2">
        <Swords className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">
        FS Movement Hub
      </span>
    </a>
  );
}
