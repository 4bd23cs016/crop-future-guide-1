
"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { vegetableData, districts, vegetables, backgroundColors } from "@/data/karnataka-yield-data";
import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";

export function AnalyticsDashboard() {
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const { t } = useLanguage();

  const translatedDistricts = districts.map(district => t(district));
  const translatedVegetables = vegetables.map(veg => t(veg));

  const transformedData = translatedDistricts.map(translatedDistrict => {
    const originalDistrictKey = districts.find(d => t(d) === translatedDistrict) || '';
    const districtData: { name: string, [key: string]: any } = { name: translatedDistrict };
    vegetableData
      .filter(item => item.District === originalDistrictKey)
      .forEach(item => {
        districtData[t(item.Vegetable)] = item.Area;
      });
    return districtData;
  });

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
                <CardTitle className="text-3xl font-bold">{t('ad_title')}</CardTitle>
                <CardDescription className="text-muted-foreground mt-1">{t('ad_description_new')}</CardDescription>
            </div>
            <div className="flex items-center gap-2 mt-4 md:mt-0">
                <Button variant={chartType === 'bar' ? 'default' : 'outline'} onClick={() => setChartType('bar')}>{t('ad_bar_chart_button')}</Button>
                <Button variant={chartType === 'line' ? 'default' : 'outline'} onClick={() => setChartType('line')}>{t('ad_line_chart_button')}</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[500px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart data={transformedData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} style={{ fontSize: '12px' }} />
                  <YAxis label={{ value: t('ad_area_axis_label'), angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ bottom: 0, left: 20 }}/>
                  {translatedVegetables.map((veg, index) => (
                    <Bar key={veg} dataKey={veg} fill={backgroundColors[index % backgroundColors.length]} />
                  ))}
                </BarChart>
              ) : (
                <LineChart data={transformedData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} style={{ fontSize: '12px' }} />
                  <YAxis label={{ value: t('ad_area_axis_label'), angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ bottom: 0, left: 20 }}/>
                  {translatedVegetables.map((veg, index) => (
                    <Line key={veg} type="monotone" dataKey={veg} stroke={backgroundColors[index % backgroundColors.length]} strokeWidth={2} />
                  ))}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">{t('ad_summary_title_new')}</CardTitle>
          <p className="text-muted-foreground mt-1">{t('ad_summary_description_new')}</p>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" className="w-full space-y-2">
            {districts.map((district, index) => (
               <motion.div
                  key={district}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                <AccordionItem value={district} className="border rounded-md px-4">
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">📍 {t(district)}</AccordionTrigger>
                    <AccordionContent>
                    <ul className="list-disc pl-5 space-y-1 text-base">
                        {vegetableData.filter(d => d.District === district).map(vegData => (
                        <li key={vegData.Vegetable}>
                            <span className="font-semibold">{t(vegData.Vegetable)}:</span> {vegData.Area} {t('ad_hectares')} - <span className="text-primary font-medium">₹{vegData.Price}/{t('ad_kg')}</span>
                        </li>
                        ))}
                    </ul>
                    </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
