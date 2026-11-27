import { Link } from "wouter";
import { Calendar, MapPin, Music2 } from "lucide-react";
import { Concert } from "@/lib/mockData";
import { motion } from "framer-motion";

interface ConcertCardProps {
  concert: Concert;
  index: number;
}

export default function ConcertCard({ concert, index }: ConcertCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <Link 
        href={`/concert/${concert.id}`}
        className="gig-card block group relative overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(217,70,239,0.15)]"
      >
        {/* Image Section */}
          <div className="gig-card-cover relative h-36 sm:h-48 w-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-10" />
            <img 
              src={concert.image} 
              alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[30%] group-hover:grayscale-0"
            />
            
            <div className="absolute top-3 right-3 z-20">
               <span className="bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                 {concert.date.split('-')[0]}
               </span>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-5 relative z-20 -mt-12">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-3xl font-bold font-display text-white group-hover:text-primary transition-colors tracking-wide">
                  {concert.artist}
                </h3>
                {concert.tour && (
                  <p className="text-sm text-primary/80 font-medium uppercase tracking-wider mt-1 mb-2">
                    {concert.tour}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2 mt-3">
              <div className="flex items-center gap-2 text-muted-foreground text-sm group-hover:text-foreground transition-colors">
                <MapPin className="w-4 h-4 text-secondary" />
                <span>{concert.venue} • {concert.city}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm group-hover:text-foreground transition-colors">
                <Calendar className="w-4 h-4 text-secondary" />
                <span>{new Date(concert.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>

            {/* Setlist Sneak Peek */}
            {concert.setlist && concert.setlist.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2 uppercase tracking-widest font-semibold">
                  <Music2 className="w-3 h-3" />
                  <span>Setlist Preview</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {concert.setlist.slice(0, 3).map((song, i) => (
                    <span key={i} className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded border border-secondary/20">
                      {song.name}
                    </span>
                  ))}
                  {concert.setlist.length > 3 && (
                    <span className="text-xs text-muted-foreground py-1 px-1">+{concert.setlist.length - 3} more</span>
                  )}
                </div>
              </div>
            )}
          </div>
      </Link>
    </motion.div>
  );
}
