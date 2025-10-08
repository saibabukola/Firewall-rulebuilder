import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RuleBuilder from './components/RuleBuilder';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <RuleBuilder />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;