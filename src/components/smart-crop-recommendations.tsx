
"use client";
import { useState, useEffect } from "react";
import { smartCropRecommendations } from "@/ai/flows/smart-crop-recommendations";
import type { SmartCropRecommendationsOutput } from "@/ai/schemas/smart-crop-recommendations-schemas";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Leaf, Star, Clock, CheckCircle } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";

const RiskBadge = ({
  riskLevel,
}: {
  riskLevel: "low" | "medium" | "high";
}) => {
  const { t } = useLanguage();
  const baseClasses = "capitalize font-bold text-xs";
  if (riskLevel === "high")
    return <Badge variant="destructive" className={baseClasses}>{t('scr_high_risk')}</Badge>;
  if (riskLevel === "medium")
    return <Badge variant="secondary" className={`${baseClasses} bg-yellow-400 text-yellow-900`}>{t('scr_medium_risk')}</Badge>;
  return <Badge variant="secondary" className={`${baseClasses} bg-green-500 text-white`}>{t('scr_low_risk')}</Badge>;
};

export function SmartCropRecommendations() {
  const [recommendations, setRecommendations] = useState<SmartCropRecommendationsOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { t, language } = useLanguage();

  useEffect(() => {
    const fetchRecommendations = async () => {
      setIsLoading(true);
      const cacheKey = `recommendations_${language}`;
      try {
        const cachedData = sessionStorage.getItem(cacheKey);
        if (cachedData) {
          setRecommendations(JSON.parse(cachedData));
        } else {
            const result = await smartCropRecommendations({
            location: "Maharashtra", // Default or dynamic location
            language: language,
            });
            setRecommendations(result);
            sessionStorage.setItem(cacheKey, JSON.stringify(result));
        }
      } catch (error) {
        console.error("Recommendations failed:", error);
        toast({
          variant: "destructive",
          title: t('cpp_error_title'),
          description: t('scr_error_description'),
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchRecommendations();
  }, [toast, t, language]);

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">{t('scr_title')}</h2>
        <p className="text-muted-foreground mt-2">{t('scr_description')}</p>
      </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-40">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <AnimatePresence>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendations?.recommendations.map((item, index) => (
                <motion.div
                  key={item.cropName}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="shadow-lg h-full flex flex-col">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                                <Leaf className="h-6 w-6 text-primary" />
                                <CardTitle className="text-2xl font-bold">{item.cropName}</CardTitle>
                                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                            </div>
                            <RiskBadge riskLevel={item.riskLevel} />
                        </div>
                         <CardDescription>{t('scr_recommended')}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow">
                        <div className="bg-primary/5 rounded-lg p-4 mb-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-muted-foreground">{t('scr_profit_score')}</span>
                                <span className="text-2xl font-bold text-primary">{item.profitScore}<span className="text-sm font-normal">/100</span></span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6 text-center">
                            <div>
                                <p className="text-sm text-muted-foreground flex items-center justify-center gap-1"><Clock className="h-4 w-4" /> {t('scr_growth_time')}</p>
                                <p className="font-bold text-lg">{item.growthTime} {t('cpp_days')}</p>
                            </div>
                             <div>
                                <p className="text-sm text-muted-foreground">{t('scr_expected_profit')}</p>
                                <p className="font-bold text-lg">₹{item.expectedProfit.toLocaleString()}</p>
                            </div>
                        </div>

                        <div className="mt-auto">
                            <h4 className="font-semibold mb-2">{t('scr_why_crop')}</h4>
                            <ul className="space-y-2 text-sm">
                                {item.reasons.map(reason => (
                                    <li key={reason} className="flex items-start gap-2">
                                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                                        <span>{reason}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        )}
    </div>
  );
}
