import Layout from "@/components/Layout";
import { UserPlus, Music, MapPin } from "lucide-react";
import { Link } from "wouter";

const SUGGESTED_USERS = [
  {
    id: 'u2',
    username: 'synth_wave_fan',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=64&h=64',
    common: 3,
    topArtist: 'The Midnight'
  },
  {
    id: 'u3',
    username: 'metalhead_88',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=64&h=64',
    common: 1,
    topArtist: 'Iron Maiden'
  },
  {
    id: 'u4',
    username: 'indie_darling',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=64&h=64',
    common: 5,
    topArtist: 'Phoenix'
  }
];

export default function Discover() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold font-display tracking-wide mb-2">DISCOVER</h1>
        <p className="text-muted-foreground mb-8">Find people who were at the same shows as you.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUGGESTED_USERS.map((user) => (
            <div key={user.id} className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Music className="w-16 h-16 text-primary" />
              </div>
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <img 
                  src={user.avatar} 
                  alt={user.username} 
                  className="w-20 h-20 rounded-full border-2 border-primary/20 mb-4 group-hover:border-primary transition-colors"
                />
                
                <h3 className="text-xl font-bold font-display mb-1">@{user.username}</h3>
                
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span>{user.common} shows in common</span>
                </div>

                <div className="w-full bg-background/50 rounded p-3 mb-6 text-sm">
                  <p className="text-muted-foreground text-xs uppercase font-bold mb-1">Top Artist</p>
                  <p className="font-medium text-foreground">{user.topArtist}</p>
                </div>

                <button className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-white border border-primary/20 hover:border-primary rounded py-2 font-bold transition-all flex items-center justify-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  <span>Connect</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
