import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Campaigns from "./components/Campaigns";
import Impact from "./components/Impact";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="bg-[#0b1120] text-white overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Campaigns />
      <Impact />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;