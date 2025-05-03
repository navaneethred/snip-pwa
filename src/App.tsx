import React, { useEffect } from 'react';
import Header from './components/Header';
import LinkForm from './components/LinkForm';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('ServiceWorker registration successful:', registration.scope);
          })
          .catch(error => {
            console.log('ServiceWorker registration failed:', error);
          });
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 opacity-30"
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/3075993/pexels-photo-3075993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
          filter: 'grayscale(100%)'
        }}
      ></div>
      
      <div className="relative z-10 flex flex-col flex-1">
        <Header />
        <div className="flex-1 flex flex-col justify-center">
          <LinkForm />
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App