import { useState } from 'react';

export default function App() {
  // useState stores data that changes — when it changes, React re-renders the UI
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function runChain() {
    setLoading(true);
    setResults(null);
    setError(null);

    try {
      // Call our backend — NOT the Anthropic API directly
      // (API key stays safe on the server)
      const response = await fetch('http://localhost:3000/api/chain', {
        method: 'POST'
      });

      const data = await response.json();
      setResults(data);

    } catch (err) {
      setError('Failed to connect to backend. Is it running?');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1>Prompt Chaining Demo</h1>
      <p style={{ color: '#666' }}>3 AI calls in sequence — each feeds the next</p>

      <button onClick={runChain} disabled={loading} style={{ padding: '10px 24px', fontSize: '16px', cursor: 'pointer' }}>
        {loading ? 'Thinking...' : 'Run the Chain'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {results && (
        <div>
          <div style={{ marginTop: '24px', padding: '16px', border: '1px solid #ddd', borderRadius: '8px' }}>
            <strong>Step 1 — Business Area</strong>
            <p>{results.step1}</p>
          </div>
          <div style={{ marginTop: '16px', padding: '16px', border: '1px solid #ddd', borderRadius: '8px' }}>
            <strong>Step 2 — Pain Point</strong>
            <p>{results.step2}</p>
          </div>
          <div style={{ marginTop: '16px', padding: '16px', border: '1px solid #ddd', borderRadius: '8px' }}>
            <strong>Step 3 — AI Solution</strong>
            <p>{results.step3}</p>
          </div>
        </div>
      )}
    </div>
  );
}