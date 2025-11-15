"use client";
import NextImage from 'next/image';
import { notFound } from 'next/navigation';
import { tracks } from '@/data/music';
import { useFavorites } from '@/components/FavoritesProvider';
import { usePlayer } from '@/components/PlayerProvider';

type Props = {
  params: { id: string };
};

export default function TrackDetail({ params }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { playTrack, addToPlaylist } = usePlayer();
  const track = tracks.find((t) => t.id === params.id);
  if (!track) return notFound();
  const fav = isFavorite(track.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {track.title}
              </h1>
              <p className="text-sm text-gray-600">{track.artist} • {track.album}</p>
            </div>
            <button
              type="button"
              onClick={() => toggleFavorite(track.id)}
              className={`inline-flex items-center justify-center rounded-md border h-9 w-9 ${fav ? 'bg-pink-100 border-pink-200 text-pink-700' : 'bg-white border-gray-200 text-gray-700'} hover:bg-pink-50`}
              aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
              title={fav ? 'Remove from favorites' : 'Add to favorites'}
            >
              {fav ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M11.645 20.91a.75.75 0 0 0 .71 0c1.91-1.062 6.9-4.6 8.97-8.471C23.713 9.964 22.14 6.75 19.15 6.75c-2.03 0-3.64 1.277-4.62 2.67-.32.45-.98.45-1.3 0-0.98-1.393-2.59-2.67-4.62-2.67-2.99 0-4.563 3.214-2.175 5.689 2.07 3.871 7.06 7.41 8.91 8.471Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
                  <path d="M12 21s-7-4.438-9-8.438C1.5 9 3 6 6 6c2.5 0 4 1.5 5 3 1-1.5 2.5-3 5-3 3 0 4.5 3 3 6.562C19 16.562 12 21 12 21Z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl border border-gray-200 bg-white">
              <NextImage
                src={track.coverImage}
                alt={`${track.title} cover`}
                fill
                className="object-cover"
                priority
              />
            </div>
            {track.description && (
              <div className="rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
                <h2 className="text-sm font-semibold text-gray-900">About this track</h2>
                <p className="mt-2 text-sm text-gray-700 leading-6">{track.description}</p>
              </div>
            )}
          </div>
          <aside className="space-y-4">
            <div className="rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700 border border-indigo-200">
                  {track.genre}
                </span>
                <div className="text-gray-700 text-sm">
                  {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')} mins
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => addToPlaylist(track)}
                className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 h-9 w-9 hover:bg-gray-50"
                aria-label="Add to playlist"
                title="Add to playlist"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M12 5a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2h-5v5a1 1 0 1 1-2 0v-5H6a1 1 0 1 1 0-2h5V6a1 1 0 0 1 1-1Z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => playTrack(track)}
                className="inline-flex items-center justify-center rounded-md bg-indigo-600 text-white h-9 w-9 hover:bg-indigo-700"
                aria-label="Play"
                title="Play"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M5 4.5v15l14-7.5-14-7.5Z" />
                </svg>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}