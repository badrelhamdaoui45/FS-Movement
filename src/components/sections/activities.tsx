import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dumbbell, Paintbrush, Music, Bike } from "lucide-react";

const activities = [
  {
    title: "Urban Dance",
    description: "Express yourself through hip-hop, breakdance, and contemporary styles.",
    icon: <Music className="h-8 w-8 text-primary" />,
    image: "https://picsum.photos/600/400?random=1",
    aiHint: "dance urban"
  },
  {
    title: "Street Sports",
    description: "Master skills in skateboarding, BMX, and parkour in a safe environment.",
    icon: <Bike className="h-8 w-8 text-primary" />,
    image: "https://picsum.photos/600/400?random=2",
    aiHint: "skateboarding parkour"
  },
  {
    title: "Graffiti & Street Art",
    description: "Unleash your creativity on canvases and walls with spray paint and markers.",
    icon: <Paintbrush className="h-8 w-8 text-primary" />,
    image: "https://picsum.photos/600/400?random=3",
    aiHint: "graffiti street art"
  },
  {
    title: "Fighting Spirit Kids",
    description: "Strength, discipline, and respect through martial arts and fitness training.",
    icon: <Dumbbell className="h-8 w-8 text-primary" />,
    image: "https://picsum.photos/600/400?random=4",
    aiHint: "kids training"
  },
];

export default function Activities() {
  return (
    <section id="activities" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Activities</h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            From the canvas to the concrete, we offer a diverse range of sports and urban arts.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity) => (
            <Card key={activity.title} className="group overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={activity.image}
                    alt={activity.title}
                    width={600}
                    height={400}
                    data-ai-hint={activity.aiHint}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                    {activity.icon}
                  <div>
                    <CardTitle className="mb-1 text-xl">{activity.title}</CardTitle>
                    <CardDescription>{activity.description}</CardDescription>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
