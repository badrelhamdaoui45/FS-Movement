import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://picsum.photos/1920/1080?random=0"
          alt="Urban sports and arts"
          fill
          priority
          data-ai-hint="action sport"
          className="object-cover brightness-50"
        />
      </div>
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl space-y-4">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Unleash Your Spirit
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Join FS Movement and dive into the world of urban sports and arts. Your journey starts here.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <a href="#activities">Explore Activities</a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="#contact">Join Us</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
