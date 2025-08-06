
"use client";
import { useState, useEffect } from "react";
import { getDashboardData } from "@/ai/flows/get-dashboard-data";
import type { RegionalMarketAnalysisOutput } from "@/ai/schemas/dashboard-data-schemas";
import { useToast } from "@/hooks/use-toast";
import { Loader2, TrendingUp, TrendingDown, Minus, Users, BarChart } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Progress } from "./ui/progress";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";

const TrendIcon = ({ trend }: { trend: "up" | "down" | "stable" }) => {
  if (trend === "up")
    return <TrendingUp className="h-4 w-4 text-green-500" />;
  if (trend === "down")
    return <TrendingDown className="h-4 w-4 text-red-500" />;
  return <Minus className="h-4 w-4 text-gray-500" />;
};

const VolatilityBadge = ({
  volatility,
}: {
  volatility: "high" | "medium" | "low";
}) => {
  const { t } = useLanguage();
  const baseClasses = "capitalize";
  if (volatility === "high")
    return <Badge variant="destructive" className={baseClasses}>{t('rmav_high_volatility')}</Badge>;
  if (volatility === "medium")
    return <Badge variant="secondary" className={`${baseClasses} bg-yellow-400 text-yellow-900`}>{t('rmav_medium_volatility')}</Badge>;
  return <Badge variant="secondary" className={`${baseClasses} bg-green-200 text-green-900`}>{t('rmav_low_volatility')}</Badge>;
};

export function RegionalMarketAnalysisView() {
  const [analysis, setAnalysis] = useState<RegionalMarketAnalysisOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    const fetchAnalysis = async () => {
      setIsLoading(true);
       const cacheKey = `regional_analysis`;
      try {
        const cachedData = sessionStorage.getItem(cacheKey);
        if (cachedData) {
          setAnalysis(JSON.parse(cachedData));
        } else {
            const result = await getDashboardData({
            cropName: "Wheat",
            location: "Maharashtra", // Default or dynamic location
            landSize: 1,
            });
            setAnalysis(result.regionalAnalysis);
            sessionStorage.setItem(cacheKey, JSON.stringify(result.regionalAnalysis));
        }
      } catch (error) {
        console.error("Analysis failed:", error);
        toast({
          variant: "destructive",
          title: t('cpp_error_title'),
          description: t('rmav_error_description'),
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchAnalysis();
  }, [toast, t]);

  return (
    <Card className="w-full shadow-lg border-2 border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-4">
            <BarChart className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-xl font-semibold">{t('rmav_title')}</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                {t('rmav_description')}
              </CardDescription>
            </div>
          </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center items-center h-40">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <AnimatePresence>
            <div className="space-y-4">
              {analysis?.analysis.map((item, index) => (
                <motion.div
                  key={item.cropName}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                      <div className="md:col-span-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-lg">{item.cropName}</h4>
                          <TrendIcon trend={item.trend} />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                           <Users className="h-4 w-4" />
                           <span>{item.farmersCount.toLocaleString()} {t('rmav_farmers')}</span>
                        </div>
                         <div className="mt-2">
                            <VolatilityBadge volatility={item.volatility} />
                         </div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">{t('rmav_demand_level')}</span>
                                <span className="text-sm font-bold text-primary">{item.demandLevel}%</span>
                            </div>
                            <Progress value={item.demandLevel} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        )}
      </CardContent>
    </Card>
  );
}
