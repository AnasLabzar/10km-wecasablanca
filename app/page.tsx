import Hero from '@/components/Hero';
import Parcours from '@/components/Parcours';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero />
      <Parcours />
      <Footer />
    </main>
  );
}