'use client';

import { useState } from 'react';
import axios from 'axios';
import { ResultDisplay } from './result-display';

export interface PredictionResult {
  prediction: string;
  confidence_human: number;
  confidence_ai: number;
  explanation: {
    avg_word_len: number;
    vocab_richness: number;
    stopword_ratio: number;
    reason: string;
  };
}

export function DetectorForm() {
  const [essay, setEssay] = useState('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!essay.trim()) {
      setError('Please enter some text!');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Call Next.js API route (which proxies to Flask backend)
      const response = await axios.post('/api/predict', { essay });
      setResult(response.data);
    } catch (err) {
      setError('Prediction failed! Make sure your Flask backend is running on localhost:5000.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setEssay('');
    setResult(null);
    setError('');
  };

  const handleCopy = async () => {
    if (!essay.trim()) {
      alert('Nothing to copy!');
      return;
    }

    try {
      await navigator.clipboard.writeText(essay);
      alert('Text copied to clipboard ✅');
    } catch {
      console.error('Failed to copy');
      alert('Failed to copy text');
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          id="essay"
          name="essay"
          value={essay}
          onChange={(e) => setEssay(e.target.value)}
          rows={15}
          placeholder="Type your essay or text here..."
          className="w-full p-3 rounded-lg bg-transparent border text-white text-base placeholder-gray-400 focus:outline-none focus:border-opacity-100 transition"
          style={{ 
            borderColor: '#eef479',
            backgroundColor: 'transparent',
            color: 'white'
          }}
        />

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            type="button"
            onClick={handleCopy}
            className="px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300"
            style={{
              backgroundColor: '#eef479',
              color: '#333',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#d9e460';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#eef479';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Copy
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300 disabled:opacity-50"
            style={{
              backgroundColor: '#eef479',
              color: '#333',
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#d9e460';
                e.currentTarget.style.transform = 'scale(1.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#eef479';
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
          >
            {loading ? 'Checking...' : 'Check'}
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300"
            style={{
              backgroundColor: '#eef479',
              color: '#333',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#d9e460';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#eef479';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Clear
          </button>
        </div>

        {error && (
          <div className="text-center text-red-400 text-sm">
            {error}
          </div>
        )}
      </form>

      {result && <ResultDisplay result={result} />}
    </div>
  );
}
