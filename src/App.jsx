import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SmoothScroll from './components/SmoothScroll'
import PageTransition from './components/PageTransition'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import Home from './pages/Home'
import Work from './pages/Work'
import Culture from './pages/Culture'
import ContactPage from './pages/ContactPage'

function App() {
  const [appReady, setAppReady] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [hasSeenPreloader, setHasSeenPreloader] = useState(false);
  // Load flag from localStorage on mount
  useEffect(() => {
    const seen = localStorage.getItem('preloaderSeen');
    if (seen) {
      setHasSeenPreloader(true);
      setAppReady(true);
    }
  }, []);

  return (
    <BrowserRouter>
      
      {/* Show Preloader until it finishes its exit animation */}
      {!preloaderDone && !hasSeenPreloader && (
          <Preloader 
            onReady={() => setAppReady(true)} 
            onComplete={() => {
              setPreloaderDone(true);
              setHasSeenPreloader(true);
              localStorage.setItem('preloaderSeen', 'true');
            }} 
          />
        )}



      {/* Initialize Lenis smooth scrolling context */}
      <SmoothScroll>
        
        {/* Only mount the Navbar and the main pages once the preloader hits 100%.
            This ensures that GSAP entrance animations (like in Hero) trigger 
            in perfect sync with the preloader sliding up. */}
        {appReady && (
          <>
            <Navbar />
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/work" element={<Work />} />
                <Route path="/culture" element={<Culture />} />
                <Route path="/contact" element={<ContactPage />} />
              </Routes>
            </PageTransition>
          </>
        )}
        
      </SmoothScroll>
    </BrowserRouter>
  )
}

export default App
