import React, { useState } from 'react';
import { CaseFormData } from '../types';

interface CaseFormProps {
  isLoading: boolean;
  onSubmit: (data: CaseFormData) => void;
}

const RANDOM_LOCATIONS = [
  "A crumbling sea-fort off the coast of Scotland, cut off at high tide.",
  "An abandoned sulfur mining town deep in the Andes mountains.",
  "A dense, fog-shrouded valley in the interior of Kalimantan.",
  "A derelict research station in the Siberian tundra, buried in snow.",
  "A subterranean bunker network in the Mojave desert, sealed since 1955.",
  "A decaying plantation house in the bayou, surrounded by black water.",
  "A wind-battered lighthouse on a rocky islet in the North Atlantic.",
  "A forgotten monastery perched on a cliff edge in the Himalayas."
];

const RANDOM_CATALYSTS = [
  "The patriarch believed the air outside carried a spiritual contagion that would rot their souls.",
  "They were convinced that World War I never ended and the outside world was a radioactive wasteland.",
  "A collective hallucination led them to believe they were the last humans left on Earth.",
  "To protect a genetic mutation they believed was a mark of divinity rather than a defect.",
  "A charismatic leader prophesied that mixing blood with 'unbelievers' would summon a dormant entity.",
  "They believed time had stopped within their borders, and leaving meant instant death by aging.",
  "Fear of a specific, recurring plague that they believed only their bloodline was immune to.",
  "They were hiding a dark secret from the colonial era that they swore to protect at all costs."
];

const DiceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 8h.01"></path>
    <path d="M8 8h.01"></path>
    <path d="M8 16h.01"></path>
    <path d="M16 16h.01"></path>
    <path d="M12 12h.01"></path>
  </svg>
);

export const CaseForm: React.FC<CaseFormProps> = ({ isLoading, onSubmit }) => {
  const [formData, setFormData] = useState<CaseFormData>({
    location: '',
    startingEra: '',
    language: 'English',
    catalyst: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRandomLocation = () => {
    const random = RANDOM_LOCATIONS[Math.floor(Math.random() * RANDOM_LOCATIONS.length)];
    setFormData(prev => ({ ...prev, location: random }));
  };

  const handleRandomCatalyst = () => {
    const random = RANDOM_CATALYSTS[Math.floor(Math.random() * RANDOM_CATALYSTS.length)];
    setFormData(prev => ({ ...prev, catalyst: random }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-neutral-900/30 border border-neutral-800 p-8 rounded-sm shadow-2xl relative overflow-hidden group">
       {/* Decorative corner markers */}
       <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-blood-800"></div>
       <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-blood-800"></div>
       <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-blood-800"></div>
       <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-blood-800"></div>

      <h2 className="text-neutral-400 font-mono text-sm tracking-[0.2em] mb-8 border-b border-neutral-800 pb-2">
        NEW CASE FILE // ENTRY 
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Location */}
        <div className="space-y-2">
          <label htmlFor="location" className="block text-neutral-500 font-mono text-xs uppercase tracking-wider">
            Location / Setting
          </label>
          <div className="relative group/input">
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="There’s a farmhouse still standing in the hills..."
              required
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 p-3 pr-10 focus:outline-none focus:border-blood-900 transition-colors font-mono text-sm placeholder-neutral-700"
            />
            <button
              type="button"
              onClick={handleRandomLocation}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-600 hover:text-blood-500 transition-colors p-1"
              title="Randomize Location"
            >
              <DiceIcon />
            </button>
          </div>
        </div>

        {/* Era & Language */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="startingEra" className="block text-neutral-500 font-mono text-xs uppercase tracking-wider">
              Starting Era
            </label>
            <input
              type="text"
              id="startingEra"
              name="startingEra"
              value={formData.startingEra}
              onChange={handleChange}
              placeholder="Late 1800s"
              required
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 p-3 focus:outline-none focus:border-blood-900 transition-colors font-mono text-sm placeholder-neutral-700"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="language" className="block text-neutral-500 font-mono text-xs uppercase tracking-wider">
              Language
            </label>
            <select
              id="language"
              name="language"
              value={formData.language}
              onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 p-3 focus:outline-none focus:border-blood-900 transition-colors font-mono text-sm appearance-none"
            >
              <option value="English">English</option>
              <option value="Indonesian">Indonesian</option>
            </select>
          </div>
        </div>

        {/* Catalyst */}
        <div className="space-y-2">
          <label htmlFor="catalyst" className="block text-neutral-500 font-mono text-xs uppercase tracking-wider">
            The Catalyst for Isolation
          </label>
          <div className="relative group/input">
            <textarea
              id="catalyst"
              name="catalyst"
              value={formData.catalyst}
              onChange={handleChange}
              rows={3}
              placeholder="A charismatic leader convinced them..."
              required
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 p-3 pr-10 focus:outline-none focus:border-blood-900 transition-colors font-mono text-sm placeholder-neutral-700 resize-none"
            />
            <button
              type="button"
              onClick={handleRandomCatalyst}
              className="absolute right-2 top-3 text-neutral-600 hover:text-blood-500 transition-colors p-1"
              title="Randomize Catalyst"
            >
              <DiceIcon />
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-6 flex justify-center md:justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className={`
              w-full md:w-auto px-8 py-3 bg-blood-900 hover:bg-blood-800 text-neutral-200 font-serif tracking-widest uppercase text-lg border border-blood-800 transition-all duration-300
              ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-[0_0_20px_rgba(138,28,28,0.3)]'}
            `}
          >
            {isLoading ? 'ACCESSING ARCHIVES...' : 'Unearth Story'}
          </button>
        </div>

      </form>
    </div>
  );
};