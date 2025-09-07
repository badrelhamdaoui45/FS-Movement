import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Activities from '@/components/sections/activities';
import Events from '@/components/sections/events';
import AiSuggestions from '@/components/sections/ai-suggestions';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Activities />
        <Events />
        <AiSuggestions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
