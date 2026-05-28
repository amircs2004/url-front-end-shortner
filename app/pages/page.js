"use client";

import { useState } from 'react';
import { shortenUrl } from '../lib/api'; // Adjust path depending on your folder structure

export default function Home() {
  const [longUrl, setLongUrl] = useState('');
  const [userId, setUserId] = useState(''); // New state to hold the typed User ID
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleShorten = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Passes both values from your state variables directly to your fetch function
      const data = await shortenUrl(longUrl, userId); 

      setResult(data.shortUrl); 
    } catch (err) {
      setError(err.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6' }}>
      <div style={{ maxWidth: '450px', width: '100%', padding: '30px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px', color: '#111827' }}>URL Shortener</h1>
        
        {/* CHANGED: Made the subtitle color much darker (#1f2937) */}
        <p style={{ color: '#1f2937', fontSize: '14px', marginBottom: '24px', fontWeight: '500' }}>
          Enter a User ID and paste your long link below.
        </p>
        
        <form onSubmit={handleShorten} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          {/* USER ID INPUT FIELD */}
          <div>
            {/* CHANGED: Label text darkened to pure dark charcoal (#111827) */}
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#111827', marginBottom: '4px' }}>User ID</label>
            <input
              type="text"
              required
              placeholder="e.g., amir_dev_99"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              // CHANGED: Darkened the text inside the input field and placeholder contrast
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #9ca3af', fontSize: '15px', boxSizing: 'border-box', color: '#111827' }}
            />
          </div>

          {/* URL INPUT FIELD */}
          <div>
            {/* CHANGED: Label text darkened to pure dark charcoal (#111827) */}
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#111827', marginBottom: '4px' }}>Long URL</label>
            <input
              type="url"
              required
              placeholder="https://example.com/very-long-link-here"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              // CHANGED: Darkened the text inside the input field and its border
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #9ca3af', fontSize: '15px', boxSizing: 'border-box', color: '#111827' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', background: '#0070f3', color: 'white', border: 'none', fontSize: '15px', fontWeight: '600', marginTop: '8px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Shortening...' : 'Shorten URL'}
          </button>
        </form>

        {/* CHANGED: Swapped to a slightly deeper crimson for high-contrast error message */}
        {error && <p style={{ color: '#b91c1c', fontSize: '14px', marginTop: '12px', fontWeight: '600' }}>{error}</p>}

        {result && (
          <div style={{ marginTop: '24px', padding: '16px', background: '#e5e7eb', borderRadius: '8px', border: '1px solid #d1d5db' }}>
            {/* CHANGED: The "Short Link" badge text is now ultra dark charcoal (#111827) */}
            <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#111827', fontWeight: '800' }}>Short Link</span>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginTop: '4px' }}>
              {/* CHANGED: Made the URL blue color slightly deeper (#0056b3) for better visibility against gray boxes */}
              <a href={result} target="_blank" rel="noreferrer" style={{ color: '#0056b3', fontWeight: '600', textDecoration: 'underline', wordBreak: 'break-all', flex: 1 }}>
                {result}
              </a>
              <button 
                onClick={() => navigator.clipboard.writeText(result)}
                // CHANGED: Darkened copy button border and text color
                style={{ padding: '6px 12px', fontSize: '13px', background: '#fff', border: '1px solid #4b5563', borderRadius: '6px', color: '#111827', fontWeight: '600', cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}