import Layout from "@/components/Layout";
import { CURRENT_USER } from "@/lib/mockData";
import { MapPin, Calendar, Users, Settings, Music } from "lucide-react";

export default function Profile() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="relative mb-20">
          {/* Cover Image */}
          <div className="h-48 w-full bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay" />
          </div>

          {/* Profile Info */}
          <div className="absolute -bottom-16 left-8 flex items-end gap-6">
            <div className="relative">
              <img 
                src={CURRENT_USER.avatar} 
                alt={CURRENT_USER.username} 
                className="w-32 h-32 rounded-full border-4 border-background shadow-xl"
              />
              <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-2 border-background" />
            </div>
            
            <div className="mb-2">
              <h1 className="text-3xl font-bold font-display tracking-wide">{CURRENT_USER.username}</h1>
              <div className="flex items-center gap-4 text-muted-foreground mt-1">
                <div className="flex items-center gap-1.5 text-sm">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{CURRENT_USER.location}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Joined 2022</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="absolute -bottom-12 right-8 flex gap-3">
             <button className="bg-card border border-border hover:bg-accent text-foreground px-4 py-2 rounded font-medium flex items-center gap-2 transition-colors">
               <Settings className="w-4 h-4" />
               Edit Profile
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Stats Column */}
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-display font-bold text-lg mb-4">STATS</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Shows</span>
                  <span className="font-bold text-xl">42</span>
                </div>
                <div className="w-full bg-muted/50 h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[70%]" />
                </div>
                
                <div className="flex justify-between items-center pt-2">
                  <span className="text-muted-foreground">Venues</span>
                  <span className="font-bold text-xl">18</span>
                </div>
                <div className="w-full bg-muted/50 h-2 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full w-[45%]" />
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <Users className="w-4 h-4" />
                FRIENDS (12)
              </h3>
              <div className="flex -space-x-2 overflow-hidden py-2">
                {[1,2,3,4,5].map((i) => (
                  <img 
                    key={i}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-background"
                    src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&w=64&h=64`}
                    alt=""
                  />
                ))}
                <div className="flex items-center justify-center h-8 w-8 rounded-full ring-2 ring-background bg-muted text-xs font-medium text-muted-foreground">
                  +7
                </div>
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="font-display font-bold text-xl">RECENT ACTIVITY</h3>
            
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4 p-4 border-b border-border last:border-0">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Music className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-bold text-foreground">@neon_rider</span> added a new show to their history.
                  </p>
                  <div className="mt-2 bg-card border border-border rounded p-3 flex gap-3">
                    <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=100&q=80" className="w-16 h-16 rounded object-cover" />
                    <div>
                      <p className="font-bold font-display">The Midnight</p>
                      <p className="text-xs text-muted-foreground">The Warfield • Nov 15</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
