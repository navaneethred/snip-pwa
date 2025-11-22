import React from 'react';
import { Cuboid as Cube } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="px-6 pt-10 pb-4" role="banner">
      <div className="flex flex-col items-start max-w-2xl mx-auto w-full">
        <div className="bg-blue-600 p-4 rounded-full mb-6" aria-hidden="true">
          <Cube className="text-white" size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          Snip & Categorize Links
        </h1>
        <p className="mt-4 text-neutral-300 text-lg md:text-xl" id="tagline">
          Quickly submit a link with meaningful categories. Built for speed & accessibility.
        </p>
      </div>
    </header>
  );
};

export default Header;