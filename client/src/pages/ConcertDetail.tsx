import { useRoute, Link } from "wouter";
import Layout from "@/components/Layout";
import { getConcertById } from "@/lib/mockData";
import { Calendar, MapPin, Music2, Share2, ArrowLeft, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function ConcertDetail() {
  const [, params] = useRoute("/concert/:id");
  const concert = getConcertById(params?.id || "");

  if (!concert) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[50vh] text-center">
          <h1 className="text-4xl font-bold font-display text-muted-foreground mb-4">404</h1>
          <p className="text-xl">Concert not found in the archives.</p>
          <Link href="/">
            <a className="mt-8 text-primary hover:underline">Return to Base</a>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <Link href="/">
          <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Feed</span>
          </a>
        </Link>

        {/* Hero Header */}
        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden mb-8 border border-border shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={concert.image} 
            alt={concert.artist} 
            className="w-full h-full object-cover"
          />
          
          <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-primary/20 backdrop-blur-md text-primary border border-primary/30 px-3 py-1 rounded text-sm font-bold uppercase tracking-widest">
                  {concert.tour || "Concert"}
                </span>
                <span className="bg-background/40 backdrop-blur-md text-white border border-white/10 px-3 py-1 rounded text-sm font-bold uppercase tracking-widest">
                  {new Date(concert.date).getFullYear()}
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black font-display text-white mb-4 tracking-tight drop-shadow-lg">
                {concert.artist.toUpperCase()}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-lg text-white/90 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-secondary" />
                  <span>{concert.venue}, {concert.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-secondary" />
                  <span>{new Date(concert.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Notes Section */}
            {concert.notes && (
              <section className="bg-card/30 border border-border rounded-xl p-6 backdrop-blur-sm">
                <h2 className="text-xl font-bold font-display tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary rounded-full"></span>
                  NOTES & MEMORIES
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-line">
                  "{concert.notes}"
                </p>
              </section>
            )}

            {/* Photos Grid */}
            <section>
              <h2 className="text-xl font-bold font-display tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-secondary rounded-full"></span>
                GALLERY
              </h2>
              {concert.photos && concert.photos.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {concert.photos.map((photo, i) => (
                    <div key={i} className="aspect-square rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all group">
                      <img 
                        src={photo} 
                        alt={`Concert photo ${i+1}`} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border border-dashed border-border rounded-xl p-8 text-center text-muted-foreground bg-card/20">
                  <p>No photos uploaded yet.</p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Buttons */}
            <div className="flex gap-2">
              <button className="flex-1 bg-card hover:bg-card/80 border border-border rounded py-2 font-medium transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>

            {/* Setlist */}
            <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold font-display tracking-widest flex items-center gap-2">
                  <Music2 className="w-4 h-4 text-primary" />
                  SETLIST
                </h3>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">Source: Setlist.fm</span>
              </div>
              
              {concert.setlist && concert.setlist.length > 0 ? (
                <ol className="space-y-3 relative border-l border-border/50 ml-3 pl-6">
                  {concert.setlist.map((song, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-border" />
                      <div className="text-sm font-medium">
                        {song.name}
                        {song.encore && <span className="ml-2 text-[10px] text-secondary border border-secondary/20 px-1 rounded bg-secondary/10 uppercase font-bold">Encore</span>}
                      </div>
                      {song.cover && (
                        <div className="text-xs text-muted-foreground">
                          {song.cover.originalArtist} Cover
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="text-sm text-muted-foreground text-center py-4">
                  Setlist not available.
                </div>
              )}
            </div>

            {/* Metadata */}
            <div className="bg-card/50 border border-border rounded-xl p-6 space-y-4">
               <div>
                 <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Added By</p>
                 <div className="flex items-center gap-3">
                   <img src={concert.user.avatar} className="w-8 h-8 rounded-full border border-border" />
                   <span className="font-medium text-sm">@{concert.user.username}</span>
                 </div>
               </div>
               <div>
                 <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">Added On</p>
                 <div className="flex items-center gap-2 text-sm">
                   <Clock className="w-4 h-4 text-muted-foreground" />
                   <span>{new Date().toLocaleDateString()}</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
