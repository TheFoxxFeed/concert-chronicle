export interface User {
  id: string;
  username: string;
  avatar: string;
  location: string;
}

export interface SetlistSong {
  name: string;
  encore?: boolean;
  cover?: { originalArtist: string };
}

export interface Concert {
  id: string;
  artist: string;
  venue: string;
  city: string;
  date: string;
  image: string;
  user: User;
  setlist?: SetlistSong[];
  photos: string[];
  notes?: string;
  rating?: number; // 1-5
  tour?: string;
  eventUrl?: string;
}

export const CURRENT_USER: User = {
  id: 'u1',
  username: 'neon_rider',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64',
  location: 'San Francisco, CA'
};

export const MOCK_CONCERTS: Concert[] = [
  {
    id: 'c1',
    artist: 'The Midnight',
    venue: 'The Warfield',
    city: 'San Francisco, CA',
    date: '2023-11-15',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    user: CURRENT_USER,
    tour: 'Change Your Heart or Die Tour',
    photos: [
      'https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1459749411177-287ce3808916?auto=format&fit=crop&w=800&q=80'
    ],
    setlist: [
      { name: 'Neon Medusa' },
      { name: 'Days of Thunder' },
      { name: 'Lost Boy' },
      { name: 'Sunset', encore: true }
    ]
  },
  {
    id: 'c2',
    artist: 'Gunship',
    venue: 'The Regency Ballroom',
    city: 'San Francisco, CA',
    date: '2023-10-31',
    image: 'https://images.unsplash.com/photo-1514525253440-b393452eeb25?auto=format&fit=crop&w=800&q=80',
    user: CURRENT_USER,
    photos: [],
    notes: 'Incredible show! The laser effects were insane.'
  },
  {
    id: 'c3',
    artist: 'Carpenter Brut',
    venue: 'The Showbox',
    city: 'Seattle, WA',
    date: '2023-09-20',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80',
    user: { ...CURRENT_USER, username: 'synth_wave_fan', id: 'u2' }, // Mock friend
    tour: 'Leather Terror Tour',
    photos: []
  }
];

const journalKey = "giglog-journal:v1";

function personalConcerts(): Concert[] {
  try {
    const concerts = JSON.parse(localStorage.getItem(journalKey) ?? "[]");
    return Array.isArray(concerts) ? concerts : [];
  } catch {
    return [];
  }
}

export const getConcerts = () => [...personalConcerts(), ...MOCK_CONCERTS];

export function addConcert(concert: Concert) {
  localStorage.setItem(journalKey, JSON.stringify([concert, ...personalConcerts()]));
}

export const getConcertById = (id: string) => getConcerts().find(c => c.id === id);
