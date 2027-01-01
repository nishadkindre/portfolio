import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import MarqueeTicker from './components/ui/MarqueeTicker';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/FeaturedProjects';
import OtherProjects from './components/sections/OtherProjects';
import Blog from './components/sections/Blog';
import Contact from './components/sections/Contact';
import MedtigoTasksPage from './pages/MedtigoTasksPage';
import BlogIndexPage from './pages/BlogIndexPage';
import BlogPostPage from './pages/BlogPostPage';
import NotFoundPage from './pages/NotFoundPage';
import useHashScroll from './hooks/useHashScroll';
import { Analytics } from "@vercel/analytics/react"

function PortfolioPage() {
  useHashScroll();

  return (
    <Layout>
      <Hero />
      {/* <MarqueeTicker /> */}
      <About />
      <Experience />
      <Projects />
      <Blog />
      <OtherProjects />
      <Contact />
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Analytics />
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/medtigo/tasks" element={<MedtigoTasksPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
