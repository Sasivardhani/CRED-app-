import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Stats from './components/Stats';
import Security from './components/Security';
import NeoPOP from './components/NeoPOP';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Stats />
      <Security />
      <NeoPOP />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
