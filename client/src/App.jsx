import React, { useState } from 'react';
import FeatureSection from './components/FeatureSection';

function App() {
  const [activeTab, setActiveTab] = useState('analyze');

  const tabs = [
    { id: 'analyze', label: 'Analyze Text', icon: '📊' },
    { id: 'grammercheck', label: 'Grammar Check', icon: '✨' },
    { id: 'spellcheck', label: 'Spell Check', icon: '📝' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              AI Writing Assistant
            </h1>
          </div>
          <nav className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-md transform scale-105'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {tabs.find(t => t.id === activeTab)?.label}
              </h2>
              <p className="text-gray-500">
                {activeTab === 'analyze' && "Get insights on sentiment, tone, and readability."}
                {activeTab === 'grammercheck' && "Fix grammatical errors and improve sentence structure."}
                {activeTab === 'spellcheck' && "Correct spelling mistakes instantly."}
              </p>
            </div>

            <FeatureSection type={activeTab} />
          </div>
        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-6 text-center text-gray-400 text-sm">
        <p>© 2025 AI Writing Assistant. Powered by Gemini.</p>
      </footer>
    </div>
  );
}

export default App;
