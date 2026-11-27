import { Link, useLocation } from "wouter";
import { CalendarDays, Compass, Guitar, House, Plus, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { icon: House, label: "Shows", href: "/" },
  { icon: CalendarDays, label: "Timeline", href: "/timeline" },
  { icon: Plus, label: "Log show", href: "/add" },
  { icon: Compass, label: "Discover", href: "/discover" },
  { icon: UserRound, label: "Profile", href: "/profile" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="gig-shell">
      <header className="gig-header">
        <Link href="/" className="gig-brand">
          <Guitar aria-hidden="true" size={22} />
          <span>Gig<span>log</span></span>
        </Link>
        <nav className="gig-nav" aria-label="Main navigation">
          {navigation.map(({ icon: Icon, label, href }) => {
            const active = location === href || (href === "/" && location.startsWith("/concert/"));
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}
                className={cn("gig-tab", href === "/add" && "gig-tab-add")}>
                <Icon aria-hidden="true" size={21} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="gig-main">{children}</main>
    </div>
  );
}
