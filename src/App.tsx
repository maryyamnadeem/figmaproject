import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import About from "./components/about";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />

      <About />
      <Footer />
    </div>
  );
}

export default App;
