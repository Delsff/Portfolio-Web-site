import './App.css';
import { AboutMe } from './components/AboutMe';
import { Contact } from './components/Contact';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Footer } from './components/footer';
import { Header } from './components/header';
import { Skills } from './components/Skills';

function App() {
  return (
    <>
      <div>
        <Header />
        <AboutMe />
        <Skills />
        <FeaturedProjects />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;
