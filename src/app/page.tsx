import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bot, Leaf, Waypoints } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="container mx-auto flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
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

      <main className="flex-1">
        <div className="relative isolate pt-14">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#80ffb1] to-[#0d9488] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
              style={{
                clipPath:
                  'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
            />
          </div>
          <div className="py-24 sm:py-32 lg:pb-40">
            <div className="container mx-auto px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                  Predict Crop Prices, <span className="text-primary">Maximize Profits</span>
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Make intelligent farming decisions with AI-powered price predictions, market analysis, and regional insights. Reduce losses and boost profitability.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <Button size="lg">Start Predicting Prices</Button>
                  <Button size="lg" variant="outline">View Market Insights</Button>
                </div>
              </div>
            </div>
          </div>
          <div className="relative mt-16 sm:mt-24">
             <div className="absolute inset-0 -z-10">
              <Image 
                src="https://placehold.co/1920x1080.png"
                alt="farm"
                layout="fill"
                objectFit="cover"
                className="opacity-10"
                data-ai-hint="farm tractor"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
            </div>
            <div className="container mx-auto px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 text-center">
                <Card>
                  <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Bot className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>AI Predictions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Leverage AI for accurate crop price and yield forecasts.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <BarChart className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Market Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">In-depth market trends and analysis for profitable decisions.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Waypoints className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Regional Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Get crop suggestions tailored to your specific location in India.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Leaf className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Sustainable Farming</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Promoting eco-friendly practices for a greener future.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
