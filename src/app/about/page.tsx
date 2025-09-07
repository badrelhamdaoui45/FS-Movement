import Image from "next/image";
import { Medal, Target, Users } from "lucide-react";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const teamMembers = [
  {
    name: "Alexandre Dupont",
    role: "Founder & Head Coach",
    avatar: "https://picsum.photos/100/100?random=1",
    aiHint: "man face",
  },
  {
    name: "Marie Dubois",
    role: "Art Director",
    avatar: "https://picsum.photos/100/100?random=2",
    aiHint: "woman face",
  },
  {
    name: "Julien Girard",
    role: "Sports Coordinator",
    avatar: "https://picsum.photos/100/100?random=3",
    aiHint: "man face",
  },
];


export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative h-[50vh] min-h-[300px] w-full flex items-center justify-center text-center text-white">
            <div className="absolute inset-0 -z-10">
                <Image
                src="https://picsum.photos/1920/1080?random=5"
                alt="Our Team"
                fill
                priority
                data-ai-hint="team working"
                className="object-cover brightness-50"
                />
            </div>
            <div className="container px-4 md:px-6">
                <div className="mx-auto max-w-3xl space-y-4">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                    About FS Movement
                </h1>
                <p className="text-lg md:text-xl text-gray-200">
                    Discover our passion for sports and urban arts, and the people who make it all happen.
                </p>
                </div>
            </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                 <div className="grid gap-12 lg:grid-cols-3">
                    <div className="flex flex-col items-center text-center">
                        <Target className="h-12 w-12 text-primary" />
                        <h3 className="mt-4 mb-2 text-2xl font-bold">Our Mission</h3>
                        <p className="text-muted-foreground">
                            To develop and promote urban sports and arts through a variety of activities, fostering creativity, discipline, and community engagement for all ages.
                        </p>
                    </div>
                     <div className="flex flex-col items-center text-center">
                        <Medal className="h-12 w-12 text-primary" />
                        <h3 className="mt-4 mb-2 text-2xl font-bold">Our History</h3>
                        <p className="text-muted-foreground">
                            Founded in 2020, FS Movement was born from a passion for empowering youth. We've grown from a small group to a vibrant community hub in Bouleternère.
                        </p>
                    </div>
                     <div className="flex flex-col items-center text-center">
                        <Users className="h-12 w-12 text-primary" />
                        <h3 className="mt-4 mb-2 text-2xl font-bold">Our Values</h3>
                        <p className="text-muted-foreground">
                           We believe in respect, perseverance, and the power of artistic and physical expression to transform lives and build a stronger community.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section id="team" className="w-full py-12 md:py-24 lg:py-32 bg-card border-y">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Meet Our Team</h2>
              <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
                The dedicated individuals behind our success.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-3">
              {teamMembers.map((member) => (
                <Card key={member.name} className="text-center">
                  <CardHeader className="items-center">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.aiHint}/>
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-xl">{member.name}</CardTitle>
                    <p className="text-primary">{member.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
