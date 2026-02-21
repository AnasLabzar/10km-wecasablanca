import Hero from '@/components/Hero';
import Parcours3D from '@/components/Parcours3D'; // L'import jdid
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero />
      <Parcours3D />
      <Footer />
    </main>
  );
}