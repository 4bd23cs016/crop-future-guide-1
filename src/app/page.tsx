import { CropPricePredictor } from "@/components/crop-price-predictor";
import { RegionalMarketAnalysis } from "@/components/regional-market-analysis";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <nav className="container mx-auto flex items-center justify-between p-4 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2">
              <div className="bg-primary p-2 rounded-md">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">Crop Future Guide</span>
                <p className="text-sm text-gray-600">Smart farming decisions</p>
              </div>
            </a>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <a href="#" className="text-sm font-semibold leading-6 text-gray-900">Dashboard</a>
            <a href="#" className="text-sm font-semibold leading-6 text-gray-900">Analytics</a>
            <a href="#" className="text-sm font-semibold leading-6 text-gray-900">Community</a>
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Button>Get Started</Button>
          </div>
        </nav>
      </header>

      <main className="flex-1 py-8">
        <div className="container mx-auto px-6 lg:px-8">
          <Accordion type="single" collapsible defaultValue="item-1" className="space-y-8">
            <CropPricePredictor />
            <RegionalMarketAnalysis />
          </Accordion>
        </div>
      </main>
    </div>
  );
}