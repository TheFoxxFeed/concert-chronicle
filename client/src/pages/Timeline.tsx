import Layout from "@/components/Layout";
import { getConcerts } from "@/lib/mockData";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowRight } from "lucide-react";

export default function Timeline() {
  const concerts = getConcerts().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  // Group by year
  const groupedConcerts: Record<string, typeof concerts> = {};
  concerts.forEach(c => {
    const year = c.date.split('-')[0];
    if (!groupedConcerts[year]) groupedConcerts[year] = [];
    groupedConcerts[year].push(c);
  });

  const years = Object.keys(groupedConcerts).sort((a, b) => Number(b) - Number(a));

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold font-display tracking-wide mb-8">TIMELINE</h1>

        <div className="space-y-8">
          {years.map((year) => (
            <div key={year} className="relative">
              {/* Year Marker */}
              <div className="inline-block mb-2 bg-card border border-primary/40 text-primary font-display font-bold text-xl px-4 py-1 rounded-full">
                {year}
              </div>

              <div className="space-y-3">
                {groupedConcerts[year].map((concert, index) => (
                  <motion.div 
                    key={concert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="group"
                  >

                    <Link 
                      href={`/concert/${concert.id}`}
                      className="block bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all hover:translate-x-1 duration-200"
                    >
                      <div className="flex">
                        {/* Date Column */}
                          <div className="bg-muted/30 p-4 flex flex-col items-center justify-center w-16 sm:w-24 shrink-0 border-r border-border">
                            <span className="text-2xl font-bold font-display text-foreground">
                              {new Date(concert.date).getDate()}
                            </span>
                            <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
                              {new Date(concert.date).toLocaleDateString('en-US', { month: 'short' })}
                            </span>
                          </div>

                          {/* Content */}
                          <div className="p-4 flex-1 flex justify-between items-center">
                            <div>
                              <h3 className="text-xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                                {concert.artist}
                              </h3>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1.5">
                                  <MapPin className="w-3.5 h-3.5" />
                                  <span>{concert.venue}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <span className="w-1 h-1 rounded-full bg-border" />
                                  <span>{concert.city}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-200">
                              <ArrowRight className="w-5 h-5 text-primary" />
                            </div>
                          </div>
                        </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
