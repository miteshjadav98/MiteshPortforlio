import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Achievements } from './components/sections/Achievements';
import { LiveProducts } from './components/sections/LiveProducts';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <div className="relative z-10 min-h-screen text-zinc-100 selection:bg-teal-400/30">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <LiveProducts />
        <Experience />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
