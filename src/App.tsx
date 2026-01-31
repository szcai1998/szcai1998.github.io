import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer'; // Import Footer
import './App.css'; // Keep App.css for custom styles if any

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Products />
      <About />
      <Contact />
      <Footer /> {/* Add Footer */}
    </>
  );
}

export default App;