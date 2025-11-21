import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-10 space-y-4">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-widest text-neutral-200 border-b border-blood-900/50 pb-6 inline-block px-8">
        THE ARCHIVE OF COLLAPSE
      </h1>
      <p className="text-blood-500/80 font-serif italic text-lg md:text-xl tracking-wide">
        “Nature demands diversity. To deny it is to invite the end.”
      </p>
    </header>
  );
};