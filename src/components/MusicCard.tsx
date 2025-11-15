"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Track } from '@/data/music';
import { useState } from 'react';
import { useFavorites } from '@/components/FavoritesProvider';
import { usePlayer } from '@/components/PlayerProvider';

type Props = {
  track: Track;
  onPlay?: (track: Track) => void;
};

export default function MusicCard({ track, onPlay }: Props) {
  const [imgOk, setImgOk] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(track.id);
  const { playTrack, addToPlaylist } = usePlayer();
  return (
    <Link
      href={`/tracks/${track.id}`}
      className="group block rounded-xl border border-gray-200 hover:border-gray-300 bg-white shadow-sm hover:shadow-md transition overflow-hidden"
    >
      <div className="relative h-52 w-full">
        {imgOk ? (
          <Image
            src={track.coverImage}
            alt={`${track.title} cover`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300" />
        )}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(track.id);
          }}
          className={`absolute top-3 left-3 inline-flex items-center justify-center rounded-md h-8 w-8 border ${fav ? 'bg-pink-100 border-pink-200 text-pink-700' : 'bg-white border-gray-200 text-gray-700'} hover:bg-pink-50 shadow`}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
          title={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {fav ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
              <path d="M11.645 20.91a.75.75 0 0 0 .71 0c1.91-1.062 6.9-4.6 8.97-8.471C23.713 9.964 22.14 6.75 19.15 6.75c-2.03 0-3.64 1.277-4.62 2.67-.32.45-.98.45-1.3 0-0.98-1.393-2.59-2.67-4.62-2.67-2.99 0-4.563 3.214-2.175 5.689 2.07 3.871 7.06 7.41 8.91 8.471Z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
              <path d="M12 21s-7-4.438-9-8.438C1.5 9 3 6 6 6c2.5 0 4 1.5 5 3 1-1.5 2.5-3 5-3 3 0 4.5 3 3 6.562C19 16.562 12 21 12 21Z" />
            </svg>
          )}
        </button>
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToPlaylist(track);
            }}
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 h-8 w-8 hover:bg-gray-50 shadow"
            aria-label="Add to playlist"
            title="Add to playlist"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
              <path d="M12 5a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2h-5v5a1 1 0 1 1-2 0v-5H6a1 1 0 1 1 0-2h5V6a1 1 0 0 1 1-1Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              (onPlay ?? playTrack)(track);
            }}
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 text-white h-8 w-8 hover:bg-indigo-700 shadow"
            aria-label="Play track"
            title="Play"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
              <path d="M5 4.5v15l14-7.5-14-7.5Z" />
            </svg>
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
            {track.title}
          </h3>
          <span className="text-xs rounded-full border px-2 py-0.5 text-gray-700">
            {track.genre}
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-600">{track.artist} • {track.album}</p>
        <div className="mt-3 text-xs text-gray-700">
          {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')} mins
        </div>
      </div>
    </Link>
  );
}