'use client';

import { useEffect, useState } from 'react';

type Pool = {
  project: string;
  symbol: string;
  apy: number;
  tvlUsd: number;
  url?: string;
};

export default function Home() {
  const [pools, setPools] = useState<Pool[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchYields = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('https://yields.llama.fi/pools');
      const data = await res.json();

      const solUsdcPools = data.data
        .filter(
          (p: any) =>
            p.chain === 'Solana' &&
            p.symbol?.toUpperCase().includes('USDC')
        )
        .sort((a: any, b: any) => b.apy - a.apy)
        .slice(0, 10);

      setPools(solUsdcPools);
    } catch (err) {
      setError('Failed to fetch yield data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-4">
        DeFi Yield Finder
      </h1>

      <p className="text-gray-400 mb-6">
        Top USDC yield opportunities on Solana
      </p>

      <button
        onClick={fetchYields}
        className="mb-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded"
      >
        Fetch Yields
      </button>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-400">{error}</p>}

      <div className="space-y-4">
        {pools.map((pool, i) => (
          <div
            key={i}
            className="border border-gray-800 rounded p-4"
          >
            <div className="font-semibold">
              {pool.project}
            </div>
            <div className="text-gray-400">
              {pool.symbol}
            </div>
            <div>APY: {pool.apy.toFixed(2)}%</div>
            <div>
              TVL: ${pool.tvlUsd.toLocaleString()}
            </div>
            {pool.url && (
              <a
                href={pool.url}
                target="_blank"
                className="text-blue-400 underline"
              >
                View Pool
              </a>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

