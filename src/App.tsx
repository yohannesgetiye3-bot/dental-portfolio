import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Solutions from '@/components/Solutions';
import WhyDentora from '@/components/WhyDentora';
import About from '@/components/About';
import Process from '@/components/Process';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <WhyDentora />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
