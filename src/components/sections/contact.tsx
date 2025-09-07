import { ContactForm } from "@/components/contact-form";
import LocationMap from "@/components/location-map";

export default function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Get In Touch</h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Have questions or want to join? Send us a message or find us on the map.
          </p>
        </div>
        <div className="mt-12 grid max-w-5xl mx-auto gap-12 lg:grid-cols-2">
            <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Contact Us</h3>
                    <p className="text-muted-foreground">Fill out the form and we'll get back to you as soon as possible.</p>
                </div>
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                    <ContactForm />
                </div>
            </div>
            <div className="flex flex-col justify-center space-y-4">
                 <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Our Location</h3>
                    <p className="text-muted-foreground">31 Rue Viader, 66130 Bouleternère, France</p>
                </div>
                <LocationMap />
            </div>
        </div>
      </div>
    </section>
  );
}
