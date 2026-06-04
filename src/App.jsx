import { Navigation } from "./components/Navigation";
import { TheWorksheet } from "./components/TheWorksheet";
import { HowTheMathWorks } from "./components/HowTheMathWorks";
import { WhyFoundersTrustIt } from "./components/WhyFoundersTrustIt";
import { FoundersUsingIt } from "./components/FoundersUsingIt";
import { TheGate } from "./components/TheGate";
import { Colophon } from "./components/Colophon";
import { StatusBar } from "./components/StatusBar";

function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navigation />
      <main>
        <TheWorksheet />
        <HowTheMathWorks />
        <WhyFoundersTrustIt />
        <FoundersUsingIt />
        <TheGate />
      </main>
      <Colophon />
      <StatusBar />
    </div>
  );
}

export default App;
