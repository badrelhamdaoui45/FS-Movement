import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, MapPin } from "lucide-react";

const events = [
  {
    title: "Urban Art Workshop",
    date: "August 10, 2024",
    time: "14:00 - 17:00",
    location: "Main Hall",
    description: "Learn spray painting techniques from local artists. All materials provided.",
    category: "Art",
  },
  {
    title: "Summer Skate Jam",
    date: "August 24, 2024",
    time: "13:00 - 19:00",
    location: "Outdoor Skatepark",
    description: "Open competition for all skill levels. Prizes, music, and BBQ.",
    category: "Sport",
  },
  {
    title: "Breakdance Battle",
    date: "September 7, 2024",
    time: "18:00 - 22:00",
    location: "Studio B",
    description: "1v1 and 2v2 battles. Sign up on the day to compete for the title.",
    category: "Dance",
  },
];

export default function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-card border-y">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Upcoming Events</h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Join our community. Mark your calendar for our next events, workshops, and training sessions.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col">
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription>{event.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  More Info
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
