export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // seconds
  genre: 'Pop' | 'Rock' | 'Hip-Hop' | 'Electronic' | 'Jazz' | 'Classical';
  coverImage: string;
  audioUrl: string;
  favorite?: boolean;
  description?: string;
};

export const tracks: Track[] = [
  {
    id: 't-101',
    title: 'Skyline Dreams',
    artist: 'Nova Waves',
    album: 'City Lights',
    duration: 222,
    genre: 'Electronic',
    coverImage:
      'https://picsum.photos/id/1015/800/600',
    audioUrl:
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    favorite: true,
    description:
      'An airy, downtempo track with shimmering synths and gentle bass lines—perfect for late-night listening.'
  },
  {
    id: 't-102',
    title: 'Sunset Boulevard',
    artist: 'Amber Lane',
    album: 'Golden Hour',
    duration: 196,
    genre: 'Pop',
    coverImage:
      'https://picsum.photos/id/1025/800/600',
    audioUrl:
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 't-103',
    title: 'Midnight Run',
    artist: 'Echo Drive',
    album: 'Neon Streets',
    duration: 254,
    genre: 'Rock',
    coverImage:
      'https://picsum.photos/id/1035/800/600',
    audioUrl:
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    id: 't-104',
    title: 'Downtown Poetry',
    artist: 'Blue Note Trio',
    album: 'Late Night Jazz',
    duration: 312,
    genre: 'Jazz',
    coverImage:
      'https://picsum.photos/id/1045/800/600',
    audioUrl:
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  }
];