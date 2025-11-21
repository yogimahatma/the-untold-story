import React, { useRef, useEffect, useState } from 'react';

interface StoryViewerProps {
  story: string | null;
  isLoading: boolean;
  error: string | null;
}

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

export const StoryViewer: React.FC<StoryViewerProps> = ({ story, isLoading, error }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isCopied, setIsCopied] = useState(false);

  // Auto-scroll to top of new story
  useEffect(() => {
    if (story && containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [story]);

  const handleCopy = async () => {
    if (!story) return;
    try {
      await navigator.clipboard.writeText(story);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!story && !isLoading && !error) return null;

  // Calculate word count if story exists
  const wordCount = story ? story.trim().split(/\s+/).filter(w => w.length > 0).length : 0;

  return (
    <div ref={containerRef} className="w-full max-w-3xl mx-auto mt-16 mb-20 animate-fadeIn">
      <div className="border border-neutral-800 bg-black p-1 md:p-2">
        <div className="border border-neutral-800 bg-neutral-950/50 p-6 md:p-12 min-h-[60vh] relative">
          
          {/* Header for the document */}
          <div className="flex justify-between items-end border-b-2 border-neutral-800 pb-4 mb-8">
            <div>
              <h3 className="text-neutral-500 font-mono text-xs uppercase tracking-[0.3em]">
                CLASSIFIED DOCUMENT
              </h3>
              <h2 className="text-neutral-300 font-serif text-2xl mt-2 tracking-wide">
                CASE FILE NARRATIVE
              </h2>
            </div>
            <div className="text-right hidden md:block">
              <div className="text-blood-800 font-mono text-xs uppercase border border-blood-900 px-2 py-1 inline-block">
                Do Not Distribute
              </div>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <div className="w-16 h-16 border-t-2 border-l-2 border-blood-800 rounded-full animate-spin"></div>
              <p className="text-blood-800 font-mono text-sm animate-pulse tracking-widest">
                COMPILING SEALED RECORDS...
              </p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-10">
              <p className="text-red-500 font-mono mb-2">ERROR ACCESSING ARCHIVE</p>
              <p className="text-neutral-600 text-sm font-mono">{error}</p>
            </div>
          )}

          {/* Story Content */}
          {story && !isLoading && (
            <div className="prose prose-invert max-w-none">
              <div className="font-mono text-neutral-300 text-sm md:text-base leading-relaxed whitespace-pre-line space-y-6 text-justify opacity-90">
                {story}
              </div>
              
              {/* Footer Stamp & Actions */}
              <div className="mt-16 pt-8 border-t border-neutral-800 text-center space-y-4">
                
                {/* Copy Button */}
                <div className="flex justify-center">
                  <button
                    onClick={handleCopy}
                    className={`
                      flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-widest uppercase border transition-all duration-300
                      ${isCopied 
                        ? 'border-green-900 text-green-600 bg-green-900/10' 
                        : 'border-neutral-800 text-neutral-500 hover:text-blood-500 hover:border-blood-900 bg-neutral-900/30 hover:bg-blood-900/10'
                      }
                    `}
                  >
                    {isCopied ? <CheckIcon /> : <CopyIcon />}
                    {isCopied ? 'Transcript Copied' : 'Copy Transcript'}
                  </button>
                </div>

                <div className="space-y-2 pt-4">
                  <div className="text-neutral-700 font-mono text-xs tracking-widest uppercase">
                    End of File • Archive ID: {Math.floor(Math.random() * 100000).toString().padStart(6, '0')}
                  </div>
                  <div className="text-neutral-600 font-mono text-[10px] tracking-[0.2em] uppercase">
                    Total Words: {wordCount}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};