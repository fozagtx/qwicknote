"use client";
import { useState } from 'react';
import { Button } from './ui/button';

export default function Search() {
  const [hits, setHits] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch search results');
      }

      const data = await response.json();
      setHits(data.hits || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
            className="flex-1 px-4 py-2 border text-black border-[#D3C6AA] rounded-lg focus:ring-2 focus:ring-[#D3C6AA] focus:border-[#D3C6AA]"
          />
          <Button 
            type="submit" 
            className="px-6 py-2 bg-[#D3C6AA] text-[#354035] rounded-lg hover:bg-[#8F9090] transition-colors"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </Button>
        </div>
      </form>

      {error && <p className="text-red-600">{error}</p>}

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
