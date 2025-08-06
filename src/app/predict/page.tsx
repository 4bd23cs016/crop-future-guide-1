
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Leaf, Calendar as CalendarIcon, MapPin, BarChart, Users, DollarSign, Lightbulb, Clock } from 'lucide-react';
import Link from 'next/link';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AnimatePresence, motion } from 'framer-motion';

// --- Hardcoded Data for Demonstration ---

// 1. Average crop prices (INR per kg)
const cropPrices: { [key: string]: number } = {
  tomato: 24,
  onion: 32,
  potato: 18,
  wheat: 20,
  rice: 40,
  maize: 15,
  sugarcane: 3,
  cotton: 55,
  brinjal: 30,
};

// 2. Crop growth durations (in days)
const cropGrowthDurations: { [key: string]: number } = {
  tomato: 90,
  onion: 120,
  potato: 100,
  wheat: 110,
  rice: 130,
  maize: 95,
  sugarcane: 365,
  cotton: 180,
  brinjal: 105,
};

// 3. Nearby farmers planting the same crop (sample data)
const nearbyFarmers: { [key: string]: number } = {
  tomato: 15,
  onion: 22,
  potato: 18,
  wheat: 45,
  rice: 60,
  maize: 30,
  sugarcane: 12,
  cotton: 8,
  brinjal: 10,
};

// 4. Historical price trends (simplified summary)
const priceTrends: { [key: string]: string } = {
  tomato: 'Price ranged from ₹20 to ₹26 per kg over the last 6 months.',
  onion: 'Price has been volatile, ranging from ₹25 to ₹40 per kg.',
  potato: 'Stable prices, hovering between ₹16 and ₹20 per kg.',
  brinjal: 'Price saw a slight increase from ₹25 to ₹32 in the last quarter.',
};

// --- Prediction Result Type ---
type PredictionResult = {
  predictedPrice: number;
  harvestDate: string;
  growthDuration: number;
  suggestedCrop: string;
  nearbyFarmers: number;
  historicalTrend: string;
};

export default function PredictPage() {
  // --- State Management ---
  const [cropName, setCropName] = useState('');
  const [location, setLocation] = useState('District X');
  const [plantingDate, setPlantingDate] = useState<Date | undefined>(new Date());
  const [farmSize, setFarmSize] = useState('2');
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  // --- Prediction Logic ---
  const handlePredictClick = () => {
    setIsLoading(true);
    setPrediction(null);
    setError(null);

    // Simulate a delay for a better loading experience
    setTimeout(() => {
      // Validate inputs
      if (!cropName || !plantingDate) {
        setError('Please select a crop and a planting date.');
        setIsLoading(false);
        return;
      }

      const lowerCaseCropName = cropName.toLowerCase();

      // Get data from hardcoded dictionaries
      const price = cropPrices[lowerCaseCropName];
      const duration = cropGrowthDurations[lowerCaseCropName];

      if (price === undefined || duration === undefined) {
        setError(`Sorry, we don't have data for "${cropName}". Please try another crop.`);
        setIsLoading(false);
        return;
      }

      // Calculate harvest date
      const harvestDate = new Date(plantingDate);
      harvestDate.setDate(harvestDate.getDate() + duration);

      // Simple logic for an alternative crop suggestion
      const suggestedCrop = lowerCaseCropName === 'tomato' ? 'Brinjal' : 'Tomato';

      // Assemble the result object
      const result: PredictionResult = {
        predictedPrice: price,
        harvestDate: format(harvestDate, 'PPP'), // Format date for readability
        growthDuration: duration,
        suggestedCrop: `${suggestedCrop} (₹${cropPrices[suggestedCrop.toLowerCase()]} per kg average, less locally planted)`,
        nearbyFarmers: nearbyFarmers[lowerCaseCropName] || 0,
        historicalTrend: priceTrends[lowerCaseCropName] || 'No trend data available.',
      };

      setPrediction(result);
      setIsLoading(false);
    }, 1500); // 1.5-second delay
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
       <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto flex items-center justify-between p-4 lg:px-8">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
              <div className="bg-primary p-2 rounded-md">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">Crop Future Guide</span>
                <p className="text-sm text-gray-600">Smart farming decisions</p>
              </div>
            </Link>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <Link href="/" className="text-sm font-semibold leading-6 text-gray-900">Dashboard</Link>
            <Link href="/analytics" className="text-sm font-semibold leading-6 text-gray-900">Analytics</Link>
            <a href="#" className="text-sm font-semibold leading-6 text-gray-900">Community</a>
          </div>
          <div className="flex lg:flex-1 lg:justify-end items-center gap-4">
             <LanguageSwitcher />
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Enhanced Crop Price Prediction</CardTitle>
            <CardDescription>Enter your farm details to get a detailed prediction.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* --- Input Form --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                <label className="text-sm font-medium">Crop Name</label>
                 <Select onValueChange={setCropName} value={cropName}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a crop" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(cropPrices).map(crop => (
                        <SelectItem key={crop} value={crop} className="capitalize">{crop}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              </div>
               <div className="space-y-2">
                  <label className="text-sm font-medium">Planting Date</label>
                   <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {plantingDate ? format(plantingDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={plantingDate}
                        onSelect={setPlantingDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
               </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Location / Region</label>
                    <Input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g., Belagavi"
                    />
                </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium">Farm Size (Hectares)</label>
                    <Input
                        type="number"
                        value={farmSize}
                        onChange={(e) => setFarmSize(e.target.value)}
                        placeholder="e.g., 2"
                    />
                </div>
            </div>

            <Button onClick={handlePredictClick} className="w-full mt-6" disabled={isLoading}>
              {isLoading ? 'Calculating...' : 'Predict Farm Outcome'}
            </Button>
            
            {/* --- Error Display --- */}
            {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
            
            {/* --- Output Section --- */}
            <AnimatePresence>
              {prediction && (
                <motion.div 
                  className="mt-8 pt-6 border-t"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="text-lg font-semibold text-center mb-4">Prediction Results</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Predicted Price */}
                    <ResultCard icon={DollarSign} title="Predicted Price" value={`₹${prediction.predictedPrice} / kg`} tooltip="Estimated price at harvest based on historical data." />
                    {/* Harvest Date */}
                    <ResultCard icon={CalendarIcon} title="Est. Harvest Date" value={prediction.harvestDate} tooltip="Calculated from planting date plus the crop's growth duration."/>
                    {/* Growth Duration */}
                    <ResultCard icon={Clock} title="Growth Duration" value={`${prediction.growthDuration} days`} tooltip="The average time this crop takes to mature." />
                    {/* Nearby Farmers */}
                    <ResultCard icon={Users} title="Nearby Farmers" value={`${prediction.nearbyFarmers} planting this`} tooltip="An estimate of farmers planting the same crop in your region."/>
                     {/* Historical Trend */}
                    <ResultCard icon={BarChart} title="Price Trend" value="View Trend" description={prediction.historicalTrend} isText={true} />
                    {/* Suggested Crop */}
                    <ResultCard icon={Lightbulb} title="Alternative Crop" value="Suggestion" description={prediction.suggestedCrop} isText={true} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </main>

       <footer className="bg-background border-t mt-16">
        <div className="container mx-auto py-6 px-6 lg:px-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Crop Future Guide. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

// Helper component for displaying result cards
function ResultCard({ icon: Icon, title, value, tooltip, description, isText = false }: {
    icon: React.ElementType,
    title: string,
    value: string,
    tooltip?: string,
    description?: string,
    isText?: boolean
}) {
    return (
        <Card className="p-4 flex flex-col items-center text-center bg-gray-50">
            <Icon className="h-6 w-6 text-primary mb-2" />
            <h4 className="font-semibold text-sm">{title}</h4>
            {isText ? (
                <p className="text-xs text-gray-600 mt-1">{description}</p>
            ) : (
                 <p className="text-xl font-bold text-gray-800">{value}</p>
            )}
            {tooltip && !isText && <p className="text-xs text-gray-500 mt-1">{tooltip}</p>}
        </Card>
    );
}
