import Layout from "@/components/Layout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, MapPin, Music, Search, Ticket, Image as ImageIcon } from "lucide-react";
import { useLocation } from "wouter";
import { addConcert, CURRENT_USER } from "@/lib/mockData";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  artist: z.string().min(1, "Artist is required"),
  venue: z.string().min(1, "Venue is required"),
  date: z.string().min(1, "Date is required"),
  city: z.string().optional(),
  tour: z.string().optional(),
  notes: z.string().optional(),
});

export default function AddConcert() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSearching, setIsSearching] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      artist: "",
      venue: "",
      date: new Date().toISOString().split('T')[0],
      city: "",
      tour: "",
      notes: ""
    }
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Mock creating a new concert
    const newConcert = {
      id: `c${Date.now()}`,
      ...values,
      city: values.city || "Unknown City",
      image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80",
      user: CURRENT_USER,
      photos: [],
      setlist: []
    };
    
    addConcert(newConcert);
    toast({
      title: "Concert Logged!",
      description: "Your show has been added to the timeline.",
    });
    setLocation("/");
  }

  // Mock Setlist.fm Search
  const handleSearch = () => {
    const artist = form.getValues("artist");
    if (!artist) return;
    
    setIsSearching(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSearching(false);
      // Auto-fill some mock data if found
      form.setValue("venue", "The Independent");
      form.setValue("city", "San Francisco, CA");
      form.setValue("tour", "2024 World Tour");
      toast({
        title: "Match Found!",
        description: `Found setlist data for ${artist} on Setlist.fm`,
      });
    }, 1500);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-display tracking-wide mb-2">LOG A SHOW</h1>
          <p className="text-muted-foreground">Add a past concert to your history or upcoming show.</p>
        </div>

        {/* Integration Toggles */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button 
            type="button"
            onClick={handleSearch}
            className="flex flex-col items-center justify-center p-6 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all group"
          >
            <div className={`w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors ${isSearching ? "animate-pulse" : ""}`}>
              <Search className="w-5 h-5" />
            </div>
            <span className="font-bold text-sm">Import from Setlist.fm</span>
            <span className="text-xs text-muted-foreground mt-1">Auto-fill setlist & venue</span>
          </button>

          <button className="flex flex-col items-center justify-center p-6 bg-card border border-border rounded-lg hover:border-secondary/50 hover:bg-secondary/5 transition-all group">
            <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:text-white transition-colors">
              <Ticket className="w-5 h-5" />
            </div>
            <span className="font-bold text-sm">Connect Ticket Acct</span>
            <span className="text-xs text-muted-foreground mt-1">Live Nation / Ticketmaster</span>
          </button>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4 bg-card/50 p-6 rounded-lg border border-border backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Artist</label>
                <div className="relative">
                  <Music className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <input 
                    {...form.register("artist")}
                    placeholder="Who did you see?"
                    className="w-full bg-background/50 border border-border rounded p-2.5 pl-10 focus:border-primary outline-none transition-colors"
                  />
                </div>
                {form.formState.errors.artist && <span className="text-red-500 text-xs">{form.formState.errors.artist.message}</span>}
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <input 
                    type="date"
                    {...form.register("date")}
                    className="w-full bg-background/50 border border-border rounded p-2.5 pl-10 focus:border-primary outline-none transition-colors [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Venue</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input 
                  {...form.register("venue")}
                  placeholder="Where was it?"
                  className="w-full bg-background/50 border border-border rounded p-2.5 pl-10 focus:border-primary outline-none transition-colors"
                />
              </div>
              {form.formState.errors.venue && <span className="text-red-500 text-xs">{form.formState.errors.venue.message}</span>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-muted-foreground">City</label>
                <input 
                  {...form.register("city")}
                  placeholder="City, State"
                  className="w-full bg-background/50 border border-border rounded p-2.5 focus:border-primary outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Tour Name</label>
                <input 
                  {...form.register("tour")}
                  placeholder="e.g. Eras Tour"
                  className="w-full bg-background/50 border border-border rounded p-2.5 focus:border-primary outline-none transition-colors"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Photos</label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-muted-foreground hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                <span className="text-sm font-medium">Drop photos here or click to upload</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Notes / Memories</label>
              <textarea 
                {...form.register("notes")}
                placeholder="How was the show? Favorite moment?"
                className="w-full bg-background/50 border border-border rounded p-3 h-24 focus:border-primary outline-none transition-colors resize-none"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(217,70,239,0.4)]"
          >
            LOG CONCERT
          </button>
        </form>
      </div>
    </Layout>
  );
}
