'use client';

import { PredictionResult } from './detector-form';

interface ResultDisplayProps {
  result: PredictionResult;
}

export function ResultDisplay({ result }: ResultDisplayProps) {
  const isHuman = result.prediction === 'Human Written';
  
  return (
    <div
      className="w-full max-w-2xl mx-auto mt-6 p-4 rounded-lg border text-white text-center transition-all duration-500"
      style={{
        backgroundColor: isHuman 
          ? 'rgba(50, 200, 50, 0.3)' 
          : 'rgba(200, 50, 50, 0.3)',
        borderColor: isHuman 
          ? 'rgb(50, 200, 50)' 
          : 'rgb(200, 50, 50)',
      }}
    >
      <h2 className="text-2xl font-bold mb-4">Prediction:</h2>
      
      <p className="text-xl font-bold mb-2">{result.prediction}</p>
      
      <p className="mb-4">
        <span>Confidence → Human: {result.confidence_human}% | AI: {result.confidence_ai}%</span>
      </p>

      <div className="space-y-2 text-left max-w-xl mx-auto">
        <p className="font-semibold">
          <strong>Reason:</strong> {result.explanation.reason}
        </p>
        <p>
          <strong>Avg Word Length:</strong> {result.explanation.avg_word_len.toFixed(2)}
        </p>
        <p>
          <strong>Vocabulary Richness:</strong> {result.explanation.vocab_richness.toFixed(2)}
        </p>
        <p>
          <strong>Stopword Ratio:</strong> {result.explanation.stopword_ratio.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
