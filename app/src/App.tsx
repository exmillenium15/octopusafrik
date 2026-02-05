import { ThemeProvider } from './context/ThemeContext';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Statistics from './sections/Statistics';
import Portfolio from './sections/Portfolio';
import Blog from './sections/Blog';
import Testimonials from './sections/Testimonials';
import Team from './sections/Team';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import FOMONotification from './components/fomo/FOMONotification';
import LiveVisitorCounter from './components/fomo/LiveVisitorCounter';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        {/* Navigation */}
        <Navigation />
        
        {/* Main Content */}
        <main>
          <Hero />
          <Services />
          <Statistics />
          <Portfolio />
          <Blog />
          <Testimonials />
          <Team />
          <Contact />
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* FOMO Components */}
        <FOMONotification />
        <LiveVisitorCounter />
      </div>
    </ThemeProvider>
  );
}

export default App;
