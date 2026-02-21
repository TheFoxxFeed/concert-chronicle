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
             <button className="bg-[#1877F2] hover:bg-[#1877F2]/90 text-white px-4 py-2 rounded font-medium flex items-center gap-2 transition-colors shadow-lg">
               <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                 <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
               </svg>
               Connect Facebook
             </button>
             <button className="bg-gradient-to-tr from-[#F58529] via-[#D6249F] to-[#285AEB] hover:opacity-90 text-white px-4 py-2 rounded font-medium flex items-center gap-2 transition-colors shadow-lg">
               <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                 <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.058-1.69-.072-4.949-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
               </svg>
               Connect Instagram
             </button>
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
