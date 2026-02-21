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
          <Link href="/" className="mt-8 text-primary hover:underline">
            Return to Base
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Feed</span>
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
            <div className="flex flex-col gap-2">
              <button className="flex-1 bg-card hover:bg-card/80 border border-border rounded py-2 font-medium transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                Share to GigLog Feed
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button className="bg-[#1877F2] hover:bg-[#1877F2]/90 text-white rounded py-2 text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-lg">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </button>
                <button className="bg-gradient-to-tr from-[#F58529] via-[#D6249F] to-[#285AEB] hover:opacity-90 text-white rounded py-2 text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-lg">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.058-1.69-.072-4.949-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </button>
              </div>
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
