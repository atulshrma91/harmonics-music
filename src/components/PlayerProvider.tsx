"use client";

import { createContext, useContext, useMemo, useState } from 'react';
import type { Track } from '@/data/music';
import PlayerBar from '@/components/PlayerBar';

type PlayerContextType = {
  current: Track | null;
  queue: Track[];
  index: number;
  playTrack: (t: Track) => void;
  playPlaylist: (list: Track[], startIndex?: number) => void;
  addToPlaylist: (t: Track) => void;
  next: () => void;
  prev: () => void;
};

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = useState<Track[]>([]);
  const [index, setIndex] = useState<number>(-1);
  const current = index >= 0 ? queue[index] : null;

  const api = useMemo<PlayerContextType>(() => ({
    current,
    queue,
    index,
    playTrack: (t: Track) => {
      setQueue([t]);
      setIndex(0);
    },
    playPlaylist: (list: Track[], startIndex: number = 0) => {
      setQueue(list);
      setIndex(Math.max(0, Math.min(startIndex, list.length - 1)));
    },
    addToPlaylist: (t: Track) => {
      setQueue((prev) => [...prev, t]);
      if (index === -1) setIndex(0);
    },
    next: () => {
      setIndex((i) => {
        const next = i + 1;
        return next < queue.length ? next : i;
      });
    },
    prev: () => {
      setIndex((i) => {
        const prev = i - 1;
        return prev >= 0 ? prev : i;
      });
    },
  }), [current, queue, index]);

  return (
    <PlayerContext.Provider value={api}>
      {children}
      {current && (
        <div className="fixed bottom-4 left-4 right-4 z-50">
          <PlayerBar
            src={current.audioUrl}
            title={current.title}
            artist={current.artist}
            coverImage={current.coverImage}
            onNext={api.next}
            onPrev={api.prev}
            position={`${index + 1} / ${queue.length}`}
          />
        </div>
      )}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}