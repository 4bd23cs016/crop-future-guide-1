
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  predictCropPrice,
  type PredictCropPriceOutput,
} from "@/ai/flows/predict-crop-price";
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

const formSchema = z.object({
  cropName: z.string().min(1, "Please select a crop."),
  location: z.string().min(2, "Location must be at least 2 characters."),
  landSize: z.coerce.number().min(0, "Land size must be a positive number."),
});

type FormValues = z.infer<typeof formSchema>;

export function FarmForecaster() {
  const [prediction, setPrediction] = useState<PredictCropPriceOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropName: "",
      location: "",
      landSize: "" as any,
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await predictCropPrice(values);
      setPrediction(result);
    } catch (error) {
      console.error("Prediction failed:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with the prediction. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card className="w-full shadow-lg border-2 border-primary/10">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-primary-foreground/90">
            Get Your Crop Forecast
          </CardTitle>
          <CardDescription className="font-body text-lg">
            Enter your planned crop and location to predict its future market price
            and discover profitable alternatives.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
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
                          <SelectItem value="wheat">Wheat</SelectItem>
                          <SelectItem value="rice">Rice</SelectItem>
                          <SelectItem value="maize">Maize</SelectItem>
                          <SelectItem value="sugarcane">Sugarcane</SelectItem>
                          <SelectItem value="cotton">Cotton</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-headline text-base">Farm Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Nashik, Maharashtra" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="landSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-headline text-base">Land Size (Hectares)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Enter land size" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full md:w-auto" variant="gradient">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Predicting...
                  </>
                ) : (
                  "Predict Price"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <AnimatePresence>
        {prediction && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-3 gap-6"
          >
            <Card className="shadow-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium font-headline">Predicted Price</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-body text-primary">
                  ₹{prediction.predictedPrice.toFixed(2)}{" "}
                  <span className="text-sm font-normal text-muted-foreground">per quintal</span>
                </div>
                <p className="text-xs text-muted-foreground font-body">
                  Estimated price at harvest time.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium font-headline">Time to Harvest</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-body text-primary">
                  {prediction.timeToHarvest} days
                </div>
                <p className="text-xs text-muted-foreground font-body">
                  Estimated time until crop is ready.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium font-headline">Predicted Yield</CardTitle>
                <Wheat className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-body text-primary">
                  {prediction.predictedYield.toFixed(2)}{" "}
                  <span className="text-sm font-normal text-muted-foreground">quintals/hectare</span>
                </div>
                <p className="text-xs text-muted-foreground font-body">
                  Estimated yield from your farm.
                </p>
              </CardContent>
            </Card>
            <Card className="md:col-span-3 shadow-md bg-accent/20 border-accent">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium font-headline text-accent-foreground/80">
                  Profitability Suggestion
                </CardTitle>
                <Lightbulb className="h-4 w-4 text-accent-foreground/70" />
              </CardHeader>
              <CardContent>
                <p className="font-body text-base text-accent-foreground">
                  {prediction.suggestion}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
