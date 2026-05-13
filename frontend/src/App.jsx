import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import PickleCatalog from './components/PickleCatalog';
import Features from './components/Features';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-body smooth-scroll bg-[var(--color-bg-warm)] min-h-screen text-[var(--color-text-dark)] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <PickleCatalog />
        <Features />
        <Process />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
