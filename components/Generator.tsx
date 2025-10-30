
import React, { useState } from 'react';
import Header from './Header';
import Spinner from './Spinner';
import { generateBananaImage } from '../services/geminiService';

const Generator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a description for the banana image.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const url = await generateBananaImage(prompt);
      setImageUrl(url);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-yellow-50">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-900 mb-2">
            The Banana Factory
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Describe your ideal banana, and let our AI bring it to life!
          </p>

          <div className="flex flex-col sm:flex-row gap-2 mb-8">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., wearing sunglasses on a beach"
              className="w-full px-4 py-3 text-lg border-2 border-yellow-300 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
              disabled={isLoading}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-yellow-900 font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 duration-200"
            >
              {isLoading ? 'Generating...' : 'Generate'}
            </button>
          </div>

          <div className="w-full bg-white rounded-xl shadow-lg aspect-square flex items-center justify-center p-4 border border-gray-200 min-h-[300px] md:min-h-[512px]">
            {isLoading && <Spinner />}
            {error && <div className="text-red-500 p-4 bg-red-100 rounded-lg">Error: {error}</div>}
            {imageUrl && !isLoading && (
              <img
                src={imageUrl}
                alt={prompt}
                className="w-full h-full object-contain rounded-lg animate-fade-in"
              />
            )}
            {!isLoading && !error && !imageUrl && (
                <div className="text-center text-gray-500">
                    <span className="text-6xl mb-4 block">🎨</span>
                    <p>Your generated banana masterpiece will appear here.</p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Generator;
