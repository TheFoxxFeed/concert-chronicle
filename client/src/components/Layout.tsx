import { Link, useLocation } from "wouter";
import { Home, Calendar, PlusCircle, User, Settings, Music, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Feed", href: "/" },
    { icon: Calendar, label: "Timeline", href: "/timeline" },
    { icon: PlusCircle, label: "Add Show", href: "/add" },
    { icon: Search, label: "Discover", href: "/discover" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card/50 backdrop-blur-sm">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold font-display">
            GL
          </div>
          <h1 className="text-xl font-bold font-display tracking-widest text-foreground">GIGLOG</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 group",
                  location === item.href
                    ? "bg-primary/10 text-primary border-l-2 border-primary"
                    : "hover:bg-accent hover:text-accent-foreground text-muted-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5", location === item.href ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                <span className="font-medium tracking-wide">{item.label}</span>
                
                {location === item.href && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
                )}
              </a>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-accent cursor-pointer transition-colors">
            <Settings className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Settings</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute inset-0 bg-[url('/images/concert-bg.png')] bg-cover bg-center opacity-5 pointer-events-none fixed" />
        <div className="relative z-10 max-w-5xl mx-auto p-4 md:p-8 pb-24 md:pb-8">
          {children}
        </div>
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-lg border-t border-border p-4 z-50">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex flex-col items-center gap-1",
                location === item.href ? "text-primary" : "text-muted-foreground"
              )}>
                <item.icon className={cn("w-6 h-6", location === item.href && "stroke-[2.5px]")} />
                <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
              </a>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
