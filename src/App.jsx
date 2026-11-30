import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NanayOverview from './components/NanayOverview';
import InteractiveMap from './components/InteractiveMap';
import WaterMetricsSimulator from './components/WaterMetricsSimulator';
import SolutionsSection from './components/SolutionsSection';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main>
        <Hero />
        <NanayOverview />
        <InteractiveMap />
        <WaterMetricsSimulator />
        <SolutionsSection />
      </main>
      <Footer />
    </div>
  );
}
