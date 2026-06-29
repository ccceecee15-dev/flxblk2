import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { Shell } from "@/components/layout/shell";

import { Home } from "@/pages/home";
import NotFound from "@/pages/not-found";

import { Foundations } from "@/pages/foundations";
import { Components } from "@/pages/components";
import { BlockchainComponents } from "@/pages/blockchain-components";
import { Patterns } from "@/pages/patterns";
import { Templates } from "@/pages/templates";
import { Tokens } from "@/pages/tokens";
import { Icons } from "@/pages/icons";
import { Playground } from "@/pages/playground";
import { About } from "@/pages/about";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/foundations" component={Foundations} />
      <Route path="/components" component={Components} />
      <Route path="/blockchain-components" component={BlockchainComponents} />
      <Route path="/patterns" component={Patterns} />
      <Route path="/templates" component={Templates} />
      <Route path="/tokens" component={Tokens} />
      <Route path="/icons" component={Icons} />
      <Route path="/playground" component={Playground} />
      <Route path="/about" component={About} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="flexblok-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Shell>
              <Router />
            </Shell>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
