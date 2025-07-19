import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import RouteChangeLoaderWrapper from './components/RouteChangeLoaderWrapper';

import Home from './pages/Home';
import Team from './pages/Team';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Footer from './components/Footer';

const App = () => {
  return (
    <>
      <Preloader />
      <RouteChangeLoaderWrapper>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </RouteChangeLoaderWrapper>
    </>
  );
};

export default App;
