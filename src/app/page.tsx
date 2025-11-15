"use client";

import MusicCard from '@/components/MusicCard';
import MusicFilters, { type MusicFiltersState } from '@/components/MusicFilters';
import { tracks } from '@/data/music';
import { useMemo, useState } from 'react';
import { useFavorites } from '@/components/FavoritesProvider';
import { usePlayer } from '@/components/PlayerProvider';

export default function Home() {
  const { isFavorite } = useFavorites();
  const { playTrack } = usePlayer();
  const [filters, setFilters] = useState<MusicFiltersState>({
    q: '',
    genre: 'All',
    favoritesOnly: false,
  });

  const filtered = useMemo(() => {
    return tracks.filter((t) => {
      if (filters.favoritesOnly && !isFavorite(t.id)) return false;
      if (filters.genre !== 'All' && t.genre !== filters.genre) return false;
      if (filters.maxDuration !== undefined && t.duration > filters.maxDuration) return false;
      if (filters.q) {
        const q = filters.q.toLowerCase();
        const hay = [t.title, t.artist, t.album, t.genre].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filters, isFavorite]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Explore music and start listening
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Browse featured tracks and filter by genre, duration, and more.
          </p>
        </div>

        <MusicFilters value={filters} onChange={setFilters} />

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t) => (
            <MusicCard key={t.id} track={t} onPlay={playTrack} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 text-center text-sm text-gray-600">
            No tracks match your filters. Try broadening your search.
          </div>
        )}
      </div>
    </div>
  );
}