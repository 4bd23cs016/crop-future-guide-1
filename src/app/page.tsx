import { Leaf } from "lucide-react";
import { FarmForecaster } from "@/components/farm-forecaster";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <header className="w-full max-w-4xl mx-auto mb-8">
        <div className="flex items-center gap-3">
          <Leaf className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-headline text-primary-foreground/90 tracking-wider">
            FarmForecaster
          </h1>
        </div>
      </header>
      <main className="w-full">
        <FarmForecaster />
      </main>
    </div>
  );
}
