
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getDashboardData } from "@/ai/flows/get-dashboard-data";
import type { SuggestOptimalCropOutput } from "@/ai/schemas/dashboard-data-schemas";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, BarChart, Lightbulb } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";

const formSchema = z.object({
  cropName: z.string().min(1, "Please select a crop."),
  location: z.string().min(2, "Location must be at least 2 characters."),
});

type FormValues = z.infer<typeof formSchema>;

export function RegionalMarketAnalysis() {
  const [suggestion, setSuggestion] = useState<SuggestOptimalCropOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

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
      const result = await getDashboardData({...values, landSize: 1});
      setSuggestion(result.optimalCrop);
    } catch (error) {
      console.error("Suggestion failed:", error);
      toast({
        variant: "destructive",
        title: t('cpp_error_title'),
        description: t('rma_error_description'),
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
              <h3 className="text-xl font-semibold">{t('rma_title')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('rma_description')}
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
                      <FormLabel>{t('rma_your_crop')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('rma_choose_crop')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="wheat">{t('common_wheat')}</SelectItem>
                          <SelectItem value="rice">{t('common_rice')}</SelectItem>
                          <SelectItem value="maize">{t('common_maize')}</SelectItem>
                          <SelectItem value="sugarcane">{t('common_sugarcane')}</SelectItem>
                          <SelectItem value="cotton">{t('common_cotton')}</SelectItem>
                           <SelectItem value="tomato">{t('common_tomato')}</SelectItem>
                           <SelectItem value="potato">{t('common_potato')}</SelectItem>
                           <SelectItem value="onion">{t('common_onion')}</SelectItem>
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
                      <FormLabel>{t('rma_your_location')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('cpp_location_placeholder')} {...field} />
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
                    {t('rma_analyzing')}
                  </>
                ) : (
                  t('rma_analyze_market')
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
                      {t('rma_suggestion')}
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
