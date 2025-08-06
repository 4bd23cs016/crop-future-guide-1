
import { CropPricePredictor } from "@/components/crop-price-predictor";
import { FarmForecaster } from "@/components/farm-forecaster";
import { RegionalMarketAnalysis } from "@/components/regional-market-analysis";
import { RegionalMarketAnalysisView } from "@/components/regional-market-analysis-view";
import { SmartCropRecommendations } from "@/components/smart-crop-recommendations";
import { Accordion } from "@/components/ui/accordion";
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
        </nav>
      </header>

      <main className="flex-1 py-8">
        <div className="container mx-auto px-6 lg:px-8">
            <FarmForecaster />
        </div>
        <div className="container mx-auto px-6 lg:px-8 mt-12">
            <RegionalMarketAnalysisView />
        </div>
        <div className="container mx-auto px-6 lg:px-8 mt-12">
            <SmartCropRecommendations />
        </div>
        <div className="container mx-auto px-6 lg:px-8 mt-12">
          <h2 className="text-3xl font-bold text-center mb-8">Deeper Analysis</h2>
          <Accordion type="single" collapsible defaultValue="item-1" className="space-y-8">
            <CropPricePredictor />
            <RegionalMarketAnalysis />
          </Accordion>
        </div>
      </main>

      <footer className="bg-background border-t mt-16">
        <div className="container mx-auto py-6 px-6 lg:px-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Crop Future Guide. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
