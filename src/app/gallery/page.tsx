import Image from "next/image";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";

const images = [
    { src: "/IMA9.jpeg", alt: "Urban Dance", aiHint: "urban dance" },
    { src: "/IMA8.jpeg", alt: "Street Sports", aiHint: "skateboarding" },
    { src: "/IMA7.jpeg", alt: "Graffiti & Street Art", aiHint: "graffiti art" },
    { src: "/IMA6.jpeg", alt: "Fighting Spirit Kids", aiHint: "kids training" },
    { src: "/IMA1.jpeg", alt: "Action shot", aiHint: "action sport" },
    { src: "/IMA2.jpeg", alt: "Parkour", aiHint: "parkour action" },
    { src: "/IMA3.jpeg", alt: "Street sport", aiHint: "street game" },
    { src: "/IMA4.jpeg", alt: "Breakdance", aiHint: "breakdance move" },
    { src: "/IMA5.jpeg", alt: "Urban art", aiHint: "urban artwork" },
    { src: "/IMA10.jpeg", alt: "Community event", aiHint: "group activity" },
    // The user requested a duplicate of IMA9.jpeg
    { src: "/IMA9.jpeg", alt: "Urban Dance session", aiHint: "urban dance" },
];

export default function GalleryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Gallery
              </h1>
              <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
                A glimpse into the energy and creativity of FS Movement.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {images.map((image, index) => (
                <div key={index} className="group relative">
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={600}
                        height={400}
                        data-ai-hint={image.aiHint}
                        className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
