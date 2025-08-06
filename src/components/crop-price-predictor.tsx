
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getDashboardData } from "@/ai/flows/get-dashboard-data";
import type { PredictCropPriceOutput } from "@/ai/schemas/dashboard-data-schemas";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, TrendingUp, Clock, Wheat, Lightbulb } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";

const formSchema = z.object({
  cropName: z.string().min(1, "Please select a crop."),
  location: z.string().min(2, "Location must be at least 2 characters."),
  landSize: z.coerce.number().min(0.1, "Land size must be a positive number."),
});

type FormValues = z.infer<typeof formSchema>;

export function CropPricePredictor() {
  const [prediction, setPrediction] = useState<PredictCropPriceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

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
      const result = await getDashboardData(values);
      setPrediction(result.pricePrediction);
    } catch (error) {
      console.error("Prediction failed:", error);
      toast({
        variant: "destructive",
        title: t('cpp_error_title'),
        description: t('cpp_error_description'),
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AccordionItem value="item-1">
      <Card className="border-2 border-primary/10 shadow-lg">
        <AccordionTrigger className="p-6 text-left">
          <div className="flex items-center gap-4">
            <TrendingUp className="h-8 w-8 text-primary" />
            <div>
              <h3 className="text-xl font-semibold">{t('cpp_title')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('cpp_description')}
              </p>
            </div>
          </div>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="cropName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('cpp_select_crop')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('cpp_choose_crop')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="wheat">{t('common_wheat')}</SelectItem>
                          <SelectItem value="rice">{t('common_rice')}</SelectItem>
                          <SelectItem value="maize">{t('common_maize')}</SelectItem>
                          <SelectItem value="sugarcane">{t('common_sugarcane')}</SelectItem>
                          <SelectItem value="cotton">{t('common_cotton')}</SelectItem>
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
                      <FormLabel>{t('cpp_location')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('cpp_location_placeholder')} {...field} />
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
                      <FormLabel>{t('cpp_land_size')}</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder={t('cpp_land_size_placeholder')} {...field} />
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
                    {t('cpp_predicting')}
                  </>
                ) : (
                  t('cpp_predict_price')
                )}
              </Button>
            </form>
          </Form>

           <AnimatePresence>
            {prediction && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mt-8 space-y-6"
              >
                <div className="grid md:grid-cols-3 gap-6">
                    <Card className="shadow-md">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">{t('cpp_predicted_price')}</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-primary">
                          ₹{prediction.predictedPrice.toFixed(2)}{" "}
                          <span className="text-sm font-normal text-muted-foreground">{t('cpp_per_quintal')}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {t('cpp_estimated_price')}
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="shadow-md">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">{t('cpp_time_to_harvest')}</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-primary">
                          {prediction.timeToHarvest} {t('cpp_days')}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {t('cpp_estimated_time')}
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="shadow-md">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">{t('cpp_predicted_yield')}</CardTitle>
                        <Wheat className="h-4 w-4 text-muted-foreground" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-primary">
                          {prediction.predictedYield.toFixed(2)}{" "}
                          <span className="text-sm font-normal text-muted-foreground">{t('cpp_quintals_hectare')}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                         {t('cpp_estimated_yield')}
                        </p>
                      </CardContent>
                    </Card>
                </div>
                 <Card className="shadow-md bg-accent/20 border-accent">
                  <CardHeader className="flex flex-row items-center gap-2 pb-2">
                    <Lightbulb className="h-4 w-4 text-accent-foreground/70" />
                    <CardTitle className="text-sm font-medium text-accent-foreground/80">
                      {t('cpp_suggestion')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-base text-accent-foreground">
                      {prediction.suggestion}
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
