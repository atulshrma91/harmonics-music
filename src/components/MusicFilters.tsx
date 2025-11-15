"use client";

import { useId } from 'react';

export type MusicFiltersState = {
  q: string;
  genre: 'All' | 'Pop' | 'Rock' | 'Hip-Hop' | 'Electronic' | 'Jazz' | 'Classical';
  favoritesOnly: boolean;
  maxDuration?: number; // seconds
};

type Props = {
  value: MusicFiltersState;
  onChange: (next: MusicFiltersState) => void;
};

export default function MusicFilters({ value, onChange }: Props) {
  const id = useId();
  return (
    <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white border border-gray-200 rounded-xl p-4 shadow-sm" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor={`${id}-q`} className="block text-xs font-medium text-gray-700 mb-1">Search</label>
        <input
          id={`${id}-q`}
          type="text"
          value={value.q}
          onChange={(e) => onChange({ ...value, q: e.target.value })}
          placeholder="Title, artist, album..."
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
        />
      </div>
      <div>
        <label htmlFor={`${id}-genre`} className="block text-xs font-medium text-gray-700 mb-1">Genre</label>
        <select
          id={`${id}-genre`}
          value={value.genre}
          onChange={(e) => onChange({ ...value, genre: e.target.value as Props['value']['genre'] })}
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
        >
          <option>All</option>
          <option>Pop</option>
          <option>Rock</option>
          <option>Hip-Hop</option>
          <option>Electronic</option>
          <option>Jazz</option>
          <option>Classical</option>
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-maxDuration`} className="block text-xs font-medium text-gray-700 mb-1">Max Duration (mins)</label>
        <input
          id={`${id}-maxDuration`}
          type="number"
          inputMode="numeric"
          value={value.maxDuration ? Math.ceil(value.maxDuration / 60) : ''}
          onChange={(e) => onChange({ ...value, maxDuration: e.target.value ? Number(e.target.value) * 60 : undefined })}
          placeholder="Any"
          className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
        />
      </div>
      <div className="flex items-end justify-between">
        <label className="inline-flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={value.favoritesOnly}
            onChange={(e) => onChange({ ...value, favoritesOnly: e.target.checked })}
            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          Favorites only
        </label>
      </div>
    </form>
  );
}