
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Leaf } from 'lucide-react';
import Link from 'next/link';
import { LanguageSwitcher } from '@/components/language-switcher';

// Hardcoded dictionary for crop prices (INR per kg)
// This is a simple data source for demonstration purposes.
const cropPrices: { [key: string]: number } = {
  tomato: 24,
  onion: 32,
  potato: 18,
  wheat: 20,
  rice: 40,
  maize: 15,
  sugarcane: 3,
  cotton: 55,
};

export default function PredictPage() {
  // State to hold the user's input crop name
  const [cropName, setCropName] = useState('');
  // State to hold the prediction result
  const [predictedPrice, setPredictedPrice] = useState<number | string | null>(null);

  // Function to handle the prediction logic
  const handlePredictClick = () => {
    // Convert input to lowercase to match the dictionary keys
    const lowerCaseCropName = cropName.toLowerCase();
    
    // Look up the price in the hardcoded dictionary
    const price = cropPrices[lowerCaseCropName];

    // Update the state with the found price or a "not found" message
    if (price !== undefined) {
      setPredictedPrice(`₹${price} per kg`);
    } else {
      setPredictedPrice('Crop not found. Please try Tomato, Onion, or Potato.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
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
      
      <main className="flex-1 flex items-center justify-center">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle>Simple Crop Price Prediction</CardTitle>
            <CardDescription>Enter a crop name to get a price estimate.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Input field for the user to enter a crop name */}
              <Input
                type="text"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                placeholder="e.g., Tomato, Onion, Potato"
              />
              {/* Button to trigger the prediction */}
              <Button onClick={handlePredictClick} className="w-full">
                Predict Average Price
              </Button>
              {/* Output box to display the prediction result */}
              {predictedPrice !== null && (
                <div className="mt-4 p-4 bg-accent rounded-md text-center">
                  <p className="text-lg font-semibold text-accent-foreground">
                    {predictedPrice}
                  </p>
                </div>
              )}
            </div>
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
