
import { CropPricePredictor } from "@/components/crop-price-predictor";
import { FarmForecaster } from "@/components/farm-forecaster";
import { RegionalMarketAnalysis } from "@/components/regional-market-analysis";
import { RegionalMarketAnalysisView } from "@/components/regional-market-analysis-view";
import { SmartCropRecommendations } from "@/components/smart-crop-recommendations";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between p-4 lg:px-8">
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
             <Button variant="gradient">Get Started</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="relative isolate pt-14 lg:pt-20">
            <div
              className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
              aria-hidden="true"
            >
              <div
                className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#a8ff78] to-[#78ffd6] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                style={{
                  clipPath:
                    'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                }}
              />
            </div>
            <div className="py-24 sm:py-32 lg:py-40">
                <div className="container mx-auto px-6 lg:px-8">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                        Predict Crop Prices, <span className="text-primary">Maximize Profits</span>
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                        Make intelligent farming decisions with AI-powered price predictions, market analysis, and regional insights. Reduce losses and boost profitability.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Button size="lg" variant="gradient">Start Predicting Prices</Button>
                            <Button size="lg" variant="outline">View Market Insights</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div id="features" className="container mx-auto px-6 lg:px-8 mt-12 space-y-12">
            <RegionalMarketAnalysisView />
            <SmartCropRecommendations />
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">Deeper Analysis</h2>
              <Accordion type="single" collapsible defaultValue="item-1" className="space-y-8">
                <CropPricePredictor />
                <RegionalMarketAnalysis />
              </Accordion>
            </div>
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
