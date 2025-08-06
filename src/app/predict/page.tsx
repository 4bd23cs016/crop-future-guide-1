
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
import { useLanguage } from '@/hooks/use-language';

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
  const { t } = useLanguage();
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
        setError(t('epp_error_no_crop'));
        setIsLoading(false);
        return;
      }

      const lowerCaseCropName = cropName.toLowerCase();

      // Get data from hardcoded dictionaries
      const price = cropPrices[lowerCaseCropName];
      const duration = cropGrowthDurations[lowerCaseCropName];

      if (price === undefined || duration === undefined) {
        setError(t('epp_error_no_data').replace('{cropName}', cropName));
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
                <span className="text-xl font-bold text-gray-900">{t('title')}</span>
                <p className="text-sm text-gray-600">{t('subtitle')}</p>
              </div>
            </Link>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <Link href="/" className="text-sm font-semibold leading-6 text-gray-900">{t('dashboard')}</Link>
            <Link href="/analytics" className="text-sm font-semibold leading-6 text-gray-900">{t('analytics')}</Link>
            <a href="https://whatsapp.com/channel/0029Van3ZFSBFLgWzBoJof27" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold leading-6 text-gray-900">{t('community')}</a>
            <Link href="/identify" className="text-sm font-semibold leading-6 text-gray-900">{t('identify_crop')}</Link>
            <Link href="/quality" className="text-sm font-semibold leading-6 text-gray-900">{t('crop_quality')}</Link>
            <Link href="/suggestions" className="text-sm font-semibold leading-6 text-gray-900">{t('suggestions')}</Link>
          </div>
          <div className="flex lg:flex-1 lg:justify-end items-center gap-4">
             <LanguageSwitcher />
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">{t('epp_title')}</CardTitle>
            <CardDescription>{t('epp_description')}</CardDescription>
          </CardHeader>
          <CardContent>
            {/* --- Input Form --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                <label className="text-sm font-medium">{t('epp_crop_name_label')}</label>
                 <Input
                    type="text"
                    value={cropName}
                    onChange={(e) => setCropName(e.target.value)}
                    placeholder={t('epp_crop_name_placeholder')}
                 />
              </div>
               <div className="space-y-2">
                  <label className="text-sm font-medium">{t('epp_planting_date_label')}</label>
                   <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {plantingDate ? format(plantingDate, "PPP") : <span>{t('epp_pick_date')}</span>}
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
                    <label className="text-sm font-medium">{t('epp_location_label')}</label>
                    <Input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder={t('epp_location_placeholder')}
                    />
                </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium">{t('epp_farm_size_label')}</label>
                    <Input
                        type="number"
                        value={farmSize}
                        onChange={(e) => setFarmSize(e.target.value)}
                        placeholder={t('epp_farm_size_placeholder')}
                    />
                </div>
            </div>

            <Button onClick={handlePredictClick} className="w-full mt-6" disabled={isLoading}>
              {isLoading ? t('epp_calculating_button') : t('epp_predict_button')}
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
                  <h3 className="text-lg font-semibold text-center mb-4">{t('epp_results_title')}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Predicted Price */}
                    <ResultCard icon={DollarSign} title={t('epp_result_predicted_price')} value={`₹${prediction.predictedPrice} ${t('epp_per_kg')}`} tooltip={t('epp_result_predicted_price_tooltip')} />
                    {/* Harvest Date */}
                    <ResultCard icon={CalendarIcon} title={t('epp_result_harvest_date')} value={prediction.harvestDate} tooltip={t('epp_result_harvest_date_tooltip')}/>
                    {/* Growth Duration */}
                    <ResultCard icon={Clock} title={t('epp_result_growth_duration')} value={`${prediction.growthDuration} ${t('cpp_days')}`} tooltip={t('epp_result_growth_duration_tooltip')} />
                    {/* Nearby Farmers */}
                    <ResultCard icon={Users} title={t('epp_result_nearby_farmers')} value={`${prediction.nearbyFarmers} ${t('rmav_farmers')}`} tooltip={t('epp_result_nearby_farmers_tooltip')}/>
                     {/* Historical Trend */}
                    <ResultCard icon={BarChart} title={t('epp_result_price_trend')} value={t('epp_result_price_trend_value')} description={prediction.historicalTrend} isText={true} />
                    {/* Suggested Crop */}
                    <ResultCard icon={Lightbulb} title={t('epp_result_alternative_crop')} value={t('epp_result_alternative_crop_value')} description={prediction.suggestedCrop} isText={true} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </main>

       <footer className="bg-background border-t mt-16">
        <div className="container mx-auto py-6 px-6 lg:px-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {t('title')}. {t('footer_rights')}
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
