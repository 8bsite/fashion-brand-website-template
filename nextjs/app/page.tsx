import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Collections from '@/components/sections/Collections';
import Index from '@/components/sections/Index';
import Voice from '@/components/sections/Voice';
import Arrivals from '@/components/sections/Arrivals';
import Palette from '@/components/sections/Palette';
import Studio from '@/components/sections/Studio';
import Notebook from '@/components/sections/Notebook';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Collections />
        <Index />
        <Voice />
        <Arrivals />
        <Palette />
        <Studio />
        <Notebook />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
