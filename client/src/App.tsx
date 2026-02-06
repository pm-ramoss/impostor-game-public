import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { GameProvider } from "./contexts/GameContext";
import PlayersSetup from "./pages/PlayersSetup";
import GameModeSelection from "./pages/GameModeSelection";
import Gameplay from "./pages/Gameplay";
import GameFinish from "./pages/GameFinish";
import GameEnd from "./pages/GameEnd";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={PlayersSetup} />
      <Route path={"/game-mode"} component={GameModeSelection} />
      <Route path={"/gameplay"} component={Gameplay} />
      <Route path={"/game-finish"} component={GameFinish} />
      <Route path={"/game-end"} component={GameEnd} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <GameProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </GameProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;