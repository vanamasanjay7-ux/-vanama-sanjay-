import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cybernetic Echoes',
    artist: 'Aura-7',
    duration: 184,
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300&h=300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: '#00f2ff', // Cyan
  },
  {
    id: '2',
    title: 'Neon Drift',
    artist: 'Bit-Crusher',
    duration: 215,
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300&h=300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: '#ff00ff', // Magenta
  },
  {
    id: '3',
    title: 'Silicon Dreams',
    artist: 'Neural-Link',
    duration: 198,
    coverUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=300&h=300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: '#39ff14', // Lime
  },
];

export const GAME_CONFIG = {
  GRID_SIZE: 20,
  INITIAL_SNAKE: [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 },
  ],
  INITIAL_DIRECTION: 'UP',
  SPEED: 100,
};
