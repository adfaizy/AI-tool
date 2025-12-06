
import React from 'react';
import { AITool } from '../types';

interface ToolCardProps {
  tool: AITool;
}

const CheckIcon: React.FC = () => (
  <svg
    className="w-5 h-5 text-green-400 flex-shrink-0"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);

const ExternalLinkIcon: React.FC = () => (
    <svg 
        className="w-4 h-4 ml-2"
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
    >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
);


const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <div className="relative p-0.5 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 hover:scale-[1.02] transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 h-full flex flex-col">
        <div className="bg-gray-800 rounded-lg p-6 h-full flex flex-col">
            <header className="flex items-center mb-4">
                <img
                src={tool.logoUrl}
                alt={`${tool.name} logo`}
                className="w-12 h-12 rounded-full mr-4 border-2 border-gray-700"
                />
                <div>
                <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                <p className="text-sm font-medium text-purple-400">{tool.category}</p>
                </div>
            </header>
            
            <p className="text-gray-300 mb-5 text-base leading-relaxed flex-grow">{tool.description}</p>
            
            <div className="mb-5">
                <h4 className="font-semibold text-gray-200 mb-2">Key Features:</h4>
                <ul className="space-y-2">
                {tool.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                    <CheckIcon />
                    <span className="ml-2 text-gray-300">{feature}</span>
                    </li>
                ))}
                </ul>
            </div>
            
            <div className="mb-6">
                <h4 className="font-semibold text-gray-200 mb-2">Primary Use Case:</h4>
                <p className="text-gray-300 italic">{tool.useCase}</p>
            </div>
            
            <footer className="mt-auto">
                <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center px-4 py-2.5 text-base font-semibold text-white bg-gray-700 rounded-lg hover:bg-purple-600 transition-colors duration-300"
                >
                Visit Site
                <ExternalLinkIcon/>
                </a>
            </footer>
        </div>
    </div>
  );
};

export default ToolCard;
