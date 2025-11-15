"use client";

import { useEffect, useRef, useState } from 'react';

type Props = {
  src: string;
  title: string;
  artist?: string;
  coverImage?: string;
  onNext?: () => void;
  onPrev?: () => void;
  position?: string; // e.g., "1 / 5"
};

export default function PlayerBar({ src, title, artist, coverImage, onNext, onPrev, position }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const autoplayOnSrcChangeRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTimeUpdate = () => setProgress(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration || 0);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoaded);
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoaded);
    };
  }, []);

  // Reset player when source changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setPlaying(false);
    setProgress(0);
    setDuration(0);
    setError(null);
    try {
      audio.pause();
      audio.currentTime = 0;
      audio.src = src;
      audio.load();
      if (autoplayOnSrcChangeRef.current) {
        autoplayOnSrcChangeRef.current = false;
        audio.play().then(() => setPlaying(true)).catch(() => setError('Playback failed. Please try again.'));
      }
    } catch (e) {
      // no-op
    }
  }, [src]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
        setError(null);
      } catch (e) {
        setError('Playback failed. Please try again.');
      }
    }
  };

  const onSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = Number(e.target.value);
    audio.currentTime = next;
    setProgress(next);
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  return (
    <div className="rounded-xl bg-white border border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        {coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverImage} alt="cover" className="size-12 rounded-md object-cover" />
        )}
        <div className="flex-1">
          <div className="text-sm font-semibold text-gray-900">{title}</div>
          {artist && <div className="text-xs text-gray-600">{artist}</div>}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (onPrev) {
                autoplayOnSrcChangeRef.current = playing || true;
                onPrev();
              }
            }}
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 h-9 w-9 hover:bg-gray-50"
            aria-label="Previous"
            title="Previous"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
              <path d="M6 5a1 1 0 0 1 1 1v5.382l9.106-5.257A1 1 0 0 1 18 7.06v9.88a1 1 0 0 1-1.894.935L7 12.618V18a1 1 0 1 1-2 0V6a1 1 0 0 1 1-1Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={toggle}
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 text-white h-9 w-9 hover:bg-indigo-700"
            aria-label={playing ? 'Pause' : 'Play'}
            title={playing ? 'Pause' : 'Play'}
          >
            {playing ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                <path d="M7 5a2 2 0 0 1 2 2v10a2 2 0 1 1-4 0V7a2 2 0 0 1 2-2Zm8 0a2 2 0 0 1 2 2v10a2 2 0 1 1-4 0V7a2 2 0 0 1 2-2Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                <path d="M5 4.5v15l14-7.5-14-7.5Z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              if (onNext) {
                autoplayOnSrcChangeRef.current = playing || true;
                onNext();
              }
            }}
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 h-9 w-9 hover:bg-gray-50"
            aria-label="Next"
            title="Next"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
              <path d="M18 5a1 1 0 0 0-1 1v5.382L7.894 6.125A1 1 0 0 0 6 7.06v9.88a1 1 0 0 0 1.894.935L17 12.618V18a1 1 0 1 0 2 0V6a1 1 0 0 0-1-1Z" />
            </svg>
          </button>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={1}
          value={progress}
          onChange={onSeek}
          className="flex-1"
        />
        <div className="text-xs text-gray-700">
          {fmt(progress)} / {fmt(duration)}
        </div>
        {position && (
          <div className="text-xs text-gray-500">{position}</div>
        )}
      </div>
      {error && (
        <div className="mt-2 text-xs text-red-600">{error}</div>
      )}
      <audio ref={audioRef} src={src} preload="metadata" crossOrigin="anonymous" />
    </div>
  );
}