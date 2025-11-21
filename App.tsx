import React, { useState } from 'react';
import { Header } from './components/Header';
import { CaseForm } from './components/CaseForm';
import { StoryViewer } from './components/StoryViewer';
import { CaseFormData, GenerationState } from './types';
import { generateCaseFile } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    story: null,
    error: null,
  });

  const handleGenerateStory = async (formData: CaseFormData) => {
    setState({ isLoading: true, story: null, error: null });

    try {
      // Real API call
      const storyText = await generateCaseFile(formData);
      setState({ isLoading: false, story: storyText, error: null });
    } catch (err: any) {
      let errorMessage = "Failed to retrieve records.";
      
      // Fallback simulation logic if API key is missing or quota exceeded (common in demos)
      // This satisfies user request to "simulate" if actual API fails
      if (err.message && (err.message.includes("API_KEY") || err.message.includes("quota"))) {
        console.warn("API Error detected, falling back to simulation as per requirements.");
        setTimeout(() => {
           const simulatedStory = `This is not folklore. This is not legend. This happened.

We are standing at the edge of the ${formData.location}. The wind here sounds different—thin, whistling through gaps in the stone that shouldn't exist. 

It began in the ${formData.startingEra}. The records tell us they came here seeking salvation. ${formData.catalyst}. It was a choice made in fear, a closing of the gates that would never reopen.

At first, the isolation was their strength. They built the farmhouse with timber hewn from the black pines that choke the valley floor. They spoke ${formData.language}, but over the decades, the dialect shifted, warping just as their bodies would eventually warp.

The bloodline closed like a fist. Without new blood, the genetic code began to fold in on itself. It started with the eyes—sensitivity to light, a pale iridescence. Then came the frailty. The children born in the third generation were small, their bones porous. But they were loved. They were protected.

By the fifth generation, the abnormalities were no longer subtle. We found journals describing "the quiet ones"—children born without vocal cords, or with limbs that bent at impossible angles. They didn't hide them; they revered them as martyrs of their purity.

The officials arrived in 1984. A census worker, looking for a headcount, found a silent colony of twenty souls living in squalor. The report mentions "disturbing physiological deviations." That report was buried. The inhabitants were moved to a facility in Nevada. The farmhouse was burned, but the stone foundation remains.

We found a child's doll in the ashes. It has three arms.

The official narrative is that the family died of natural causes. But if you walk the perimeter of the property at dusk, you feel watched. There is a theory that not everyone was taken that day. That perhaps, deep in the woods, the bloodline continues, pure and terrible, waiting for the world to end again.`;
           
           setState({ isLoading: false, story: simulatedStory, error: null });
        }, 3000);
        return;
      }

      setState({ 
        isLoading: false, 
        story: null, 
        error: errorMessage 
      });
    }
  };

  return (
    <div className="min-h-screen bg-black text-neutral-200 p-6 md:p-12 selection:bg-blood-900 selection:text-white overflow-x-hidden">
      {/* Scanline overlay effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 bg-[length:100%_2px,3px_100%]"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <Header />
        
        <main className="flex flex-col items-center">
          <CaseForm 
            isLoading={state.isLoading} 
            onSubmit={handleGenerateStory} 
          />
          
          <StoryViewer 
            story={state.story}
            isLoading={state.isLoading}
            error={state.error}
          />
        </main>
        
        <footer className="text-center text-neutral-800 text-xs font-mono mt-20 pb-10 uppercase tracking-widest">
          Restricted Access // Authorized Personnel Only // 2024
        </footer>
      </div>
    </div>
  );
};

export default App;