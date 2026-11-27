import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AddConcert from "@/pages/AddConcert";
import ConcertDetail from "@/pages/ConcertDetail";
import Timeline from "@/pages/Timeline";
import Discover from "@/pages/Discover";
import Profile from "@/pages/Profile";

import Connections from "@/pages/Connections";

import Friends from "@/pages/Friends";
import SharedShow from "@/pages/SharedShow";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/add" component={AddConcert} />
      <Route path="/timeline" component={Timeline} />
      <Route path="/discover" component={Discover} />
      <Route path="/profile" component={Profile} />
      <Route path="/connections" component={Connections} />
      <Route path="/concert/:id" component={ConcertDetail} />
      <Route path="/friends" component={Friends} />
      <Route path="/show/:id" component={SharedShow} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
