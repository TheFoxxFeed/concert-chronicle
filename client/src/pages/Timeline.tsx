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

        <div className="relative border-l-2 border-border ml-4 md:ml-8 space-y-12">
          {years.map((year) => (
            <div key={year} className="relative">
              {/* Year Marker */}
              <div className="absolute -left-[42px] md:-left-[58px] top-0 bg-background border border-primary text-primary font-display font-bold text-xl px-2 py-1 rounded shadow-[0_0_15px_rgba(217,70,239,0.2)]">
                {year}
              </div>

              <div className="space-y-8 pt-2">
                {groupedConcerts[year].map((concert, index) => (
                  <motion.div 
                    key={concert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="relative ml-8 group"
                  >
                    {/* Dot on timeline */}
                    <div className="absolute -left-[41px] top-6 w-4 h-4 rounded-full bg-card border-2 border-muted-foreground group-hover:border-primary group-hover:bg-primary transition-colors z-10 shadow-[0_0_0_4px_hsl(var(--background))]" />

                    <Link 
                      href={`/concert/${concert.id}`}
                      className="block bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all hover:translate-x-1 duration-200"
                    >
                      <div className="flex flex-col md:flex-row">
                        {/* Date Column */}
                          <div className="bg-muted/30 p-4 flex flex-col items-center justify-center min-w-[100px] border-b md:border-b-0 md:border-r border-border">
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
                              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1.5">
                                  <MapPin className="w-3.5 h-3.5" />
                                  <span>{concert.venue}</span>
                                </div>
                                <div className="hidden md:flex items-center gap-1.5">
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
