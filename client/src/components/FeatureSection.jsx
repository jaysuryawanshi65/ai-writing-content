import React, { useState } from 'react';
import axios from 'axios';

const FeatureSection = ({ type }) => {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Assuming backend runs on port 8000
      const endpoint = `http://localhost:8000/api/${type}`;
      const response = await axios.post(endpoint, { text });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to process request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const renderResult = () => {
    if (!result) return null;

    if (type === 'analyze') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <h3 className="font-semibold text-blue-700 mb-1">Sentiment</h3>
            <p className="text-blue-900">{result.sentiment || "N/A"}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
            <h3 className="font-semibold text-purple-700 mb-1">Tone</h3>
            <p className="text-purple-900">{result.tone || "N/A"}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
            <h3 className="font-semibold text-green-700 mb-1">Readability</h3>
            <p className="text-green-900">
              {typeof result.readability === 'object' 
                ? Object.entries(result.readability).map(([key, value]) => (
                    <span key={key} className="block">
                      <span className="font-semibold capitalize">{key.replace(/_/g, ' ')}:</span> {value}
                    </span>
                  ))
                : result.readability || "N/A"}
            </p>
          </div>
          {result.suggestions && (
            <div className="col-span-1 md:col-span-3 bg-gray-50 p-4 rounded-xl border border-gray-200 mt-2">
              <h3 className="font-semibold text-gray-700 mb-1">Suggestions</h3>
              <p className="text-gray-800">{result.suggestions}</p>
            </div>
          )}
        </div>
      );
    }

    if (type === 'grammercheck' || type === 'spellcheck') {
      return (
        <div className="mt-6 space-y-4">
          <div className="bg-green-50 p-5 rounded-xl border border-green-100">
            <h3 className="font-semibold text-green-700 mb-2 flex items-center">
              <span className="bg-green-200 text-green-700 p-1 rounded mr-2">✓</span> 
              Corrected Text
            </h3>
            <p className="text-lg text-gray-800 leading-relaxed">{result.correctedText || result.raw}</p>
          </div>
          
          {result.explanation && (
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
              <h3 className="font-semibold text-yellow-700 mb-1">Explanation</h3>
              <p className="text-yellow-900">{result.explanation}</p>
            </div>
          )}
          
          {result.corrections && result.corrections.length > 0 && (
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
              <h3 className="font-semibold text-yellow-700 mb-1">Corrections Made</h3>
              <ul className="list-disc list-inside text-yellow-900">
                {result.corrections.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          )}
        </div>
      );
    }

    return <pre className="bg-gray-100 p-4 rounded-lg mt-4 overflow-auto">{JSON.stringify(result, null, 2)}</pre>;
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your text here..."
          className="w-full h-48 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-lg"
        />
        <div className="absolute bottom-3 right-3 text-xs text-gray-400">
          {text.length} characters
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleAnalyze}
          disabled={loading || !text.trim()}
          className={`px-6 py-3 rounded-xl font-semibold text-white shadow-lg transition-all transform hover:-translate-y-0.5 ${
            loading || !text.trim()
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-500/30'
          }`}
        >
          {loading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : (
            'Run Analysis'
          )}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 animate-fade-in">
          {error}
        </div>
      )}

      {renderResult()}
    </div>
  );
};

export default FeatureSection;
