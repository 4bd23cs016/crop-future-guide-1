
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, TrendingUp, Clock, Lightbulb, Wheat } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

// This is the hardcoded dictionary for crop prices.
// It's a simple key-value store where the key is the crop name
// and the value is the predicted price in INR per kg.
const cropPrices: { [key: string]: number } = {
  Tomato: 24,
  Onion: 32,
  Potato: 18,
  Wheat: 20,
  Rice: 25,
  Sugarcane: 3,
  Cotton: 60,
};

const formSchema = z.object({
  cropName: z.string().min(1, "Please select a crop."),
});

type FormValues = z.infer<typeof formSchema>;

export function FarmForecaster() {
  const [predictedPrice, setPredictedPrice] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropName: "",
    },
  });

  // This function is triggered when the form is submitted.
  // It simulates an API call and predicts the price based on the hardcoded dictionary.
  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setPredictedPrice(null);

    // This is a simple function to predict the price.
    // It looks up the crop name in our hardcoded `cropPrices` dictionary.
    const price = cropPrices[values.cropName];

    // We use a timeout to simulate a network request.
    setTimeout(() => {
      if (price !== undefined) {
        setPredictedPrice(price);
      } else {
        toast({
          variant: "destructive",
          title: "Crop not found",
          description: "The selected crop is not in our prediction database.",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Predict Crop Prices, <span className="text-primary">Maximize Profits</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
              Enter your planned crop to get an instant price prediction.
          </p>
      </div>
      <Card className="w-full shadow-lg border-2 border-primary/10">
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="cropName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-headline text-base">Select Crop</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a crop to analyze" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.keys(cropPrices).map(crop => (
                          <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full md:w-auto" variant="gradient">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Predicting...
                  </>
                ) : (
                  "Start Predicting Prices"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <AnimatePresence>
        {predictedPrice !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <Card className="shadow-md inline-block">
                <CardHeader>
                    <CardTitle>Predicted Price</CardTitle>
                </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">
                  ₹{predictedPrice.toFixed(2)}{" "}
                  <span className="text-lg font-normal text-muted-foreground">per kg</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
