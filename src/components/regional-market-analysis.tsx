"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { suggestOptimalCrop, type SuggestOptimalCropOutput } from "@/ai/flows/suggest-optimal-crop";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, BarChart, Lightbulb } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { AnimatePresence, motion } from "framer-motion";

const formSchema = z.object({
  cropName: z.string().min(1, "Please select a crop."),
  location: z.string().min(2, "Location must be at least 2 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export function RegionalMarketAnalysis() {
  const [suggestion, setSuggestion] = useState<SuggestOptimalCropOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropName: "",
      location: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestOptimalCrop(values);
      setSuggestion(result);
    } catch (error) {
      console.error("Suggestion failed:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with the analysis. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AccordionItem value="item-2">
      <Card className="border shadow-lg">
        <AccordionTrigger className="p-6 text-left">
          <div className="flex items-center gap-4">
            <BarChart className="h-8 w-8 text-primary" />
            <div>
              <h3 className="text-xl font-semibold">Regional Market Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Current farming patterns and market demand in your region
              </p>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="cropName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Planned Crop</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a crop" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="wheat">Wheat</SelectItem>
                          <SelectItem value="rice">Rice</SelectItem>
                          <SelectItem value="maize">Maize</SelectItem>
                          <SelectItem value="sugarcane">Sugarcane</SelectItem>
                          <SelectItem value="cotton">Cotton</SelectItem>
                           <SelectItem value="tomato">Tomato</SelectItem>
                           <SelectItem value="potato">Potato</SelectItem>
                           <SelectItem value="onion">Onion</SelectItem>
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
                      <FormLabel>Your Location</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your district/state" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" variant="gradient" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Market"
                )}
              </Button>
            </form>
          </Form>

          <AnimatePresence>
            {suggestion && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mt-8"
              >
                <Card className="shadow-md bg-accent/20 border-accent">
                  <CardHeader className="flex flex-row items-center gap-2 pb-2">
                    <Lightbulb className="h-4 w-4 text-accent-foreground/70" />
                    <CardTitle className="text-sm font-medium text-accent-foreground/80">
                      Optimal Crop Suggestion
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold text-primary">{suggestion.suggestedCrop}</p>
                    <p className="text-base text-accent-foreground mt-2">
                      {suggestion.reason}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}
