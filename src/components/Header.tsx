import React from 'react';
import { Cuboid as Cube } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="px-6 pt-16 pb-4">
      <div className="flex flex-col items-start">
        <div className="bg-blue-600 p-4 rounded-full mb-6">
          <Cube className="text-white" size={32} />
        </div>
        <h1 className="text-5xl font-bold text-white leading-tight">
          Empower Your Project
        </h1>
      </div>
    </header>
  );
};

export default Header;