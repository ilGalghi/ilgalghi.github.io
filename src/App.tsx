
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Resume } from './components/Resume';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { AppList } from './components/apps/AppList';
import { AppLapisCalc } from './components/apps/AppLapisCalc';
import { AppNeurook } from './components/apps/AppNeurook';
import { NeurookHowToApiKey } from './components/apps/NeurookHowToApiKey';

function MainSite() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Resume />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  );
}

function App() {
  return (
    <div className="bg-bg min-h-screen text-text-primary selection:bg-accent/30 selection:text-white">
      <Router>
        <Routes>
          <Route path="/" element={<MainSite />} />
          <Route path="/app" element={<AppList />} />
          <Route path="/app/lapiscalc" element={<AppLapisCalc />} />
          <Route path="/app/neurook" element={<AppNeurook />} />
          <Route path="/app/neurook/how-to-get-api-key" element={<NeurookHowToApiKey />} />
          {/* Old app name (Caissa Node): links in installed app versions still point here */}
          <Route path="/app/caissachess" element={<Navigate to="/app/neurook" replace />} />
          <Route path="/app/caissachess/how-to-get-api-key" element={<Navigate to="/app/neurook/how-to-get-api-key" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
