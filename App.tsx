import React, { useState, useMemo } from 'react';
import ToolCard from './components/ToolCard';
import { aiTools } from './constants';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    const lowercasedQuery = searchQuery.toLowerCase().trim();
    if (!lowercasedQuery) {
      return aiTools;
    }
    return aiTools.filter(tool =>
      tool.name.toLowerCase().includes(lowercasedQuery) ||
      tool.category.toLowerCase().includes(lowercasedQuery) ||
      tool.description.toLowerCase().includes(lowercasedQuery) ||
      tool.useCase.toLowerCase().includes(lowercasedQuery) ||
      tool.features.join(' ').toLowerCase().includes(lowercasedQuery)
    );
  }, [searchQuery]);


  return (
    <div className="min-h-screen bg-[#758A8F] font-sans antialiased">
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 shadow-lg">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center py-4 gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
              AI Tool Directory
            </h1>
            <div className="mt-1">
              <span className="inline-block bg-gray-800 text-purple-300 text-xs font-semibold px-3 py-1 rounded-full border border-gray-700">
                Now Featuring {aiTools.length} Tools
              </span>
            </div>
          </div>

          <div className="w-full sm:w-auto sm:max-w-md lg:max-w-lg flex-grow">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="search"
                name="search"
                id="search"
                className="block w-full bg-gray-800 border border-gray-700 rounded-md py-2.5 pl-10 pr-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                placeholder="Search for tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search for AI tools"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-48 sm:pt-36">
        <div className="text-center mb-12 md:mb-16">
           <p className="max-w-3xl mx-auto text-lg sm:text-xl text-gray-900">
            A curated collection of cutting-edge AI tools for creativity, research, and productivity.
          </p>
        </div>

        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-800 py-16">
            <h2 className="text-2xl font-bold text-gray-900">No Tools Found</h2>
            <p className="mt-2">Try adjusting your search query to find what you're looking for.</p>
          </div>
        )}

        <footer className="text-center mt-16 text-gray-800">
            <p>Built by a world-class senior frontend React engineer.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;