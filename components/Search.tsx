"use client"
import { useState } from 'react';

export default function Search() {
  const [hits, setHits] = useState([]);
  const [query, setQuery] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch('/api/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    const data = await response.json();
    setHits(data.hits);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-2">
          <input 
            name="query" 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..." 
            className="flex-1 px-4 py-2 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button 
            type="submit" 
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
        </div>
      </form>
      <div className="space-y-4">
        {hits.map((hit: any) => (
          <div key={hit.id} className="p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-800">{hit.title}</h3>
            <a href={hit.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
              {hit.link}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
