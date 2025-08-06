
"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { yieldData, districts, crops, backgroundColors } from "@/data/karnataka-yield-data";
import { motion } from "framer-motion";

const transformedData = districts.map(district => {
  const districtData: { name: string, [key: string]: any } = { name: district };
  yieldData
    .filter(item => item.District === district)
    .forEach(item => {
      districtData[item.Crop] = item.Yield;
    });
  return districtData;
});

export function AnalyticsDashboard() {
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
                <CardTitle className="text-3xl font-bold">Karnataka Crop Yield Analytics</CardTitle>
                <p className="text-muted-foreground mt-1">District-wise crop performance dashboard</p>
            </div>
            <div className="flex items-center gap-2 mt-4 md:mt-0">
                <Button variant={chartType === 'bar' ? 'default' : 'outline'} onClick={() => setChartType('bar')}>Bar Chart</Button>
                <Button variant={chartType === 'line' ? 'default' : 'outline'} onClick={() => setChartType('line')}>Line Chart</Button>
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
                  <YAxis label={{ value: 'Yield (tonnes/hectare)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ bottom: 0, left: 20 }}/>
                  {crops.map((crop, index) => (
                    <Bar key={crop} dataKey={crop} fill={backgroundColors[index % backgroundColors.length]} />
                  ))}
                </BarChart>
              ) : (
                <LineChart data={transformedData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} style={{ fontSize: '12px' }} />
                  <YAxis label={{ value: 'Yield (tonnes/hectare)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ bottom: 0, left: 20 }}/>
                  {crops.map((crop, index) => (
                    <Line key={crop} type="monotone" dataKey={crop} stroke={backgroundColors[index % backgroundColors.length]} strokeWidth={2} />
                  ))}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">District-wise Yield Summary</CardTitle>
          <p className="text-muted-foreground mt-1">Detailed crop yield data for each district.</p>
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
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">📍 {district}</AccordionTrigger>
                    <AccordionContent>
                    <ul className="list-disc pl-5 space-y-1 text-base">
                        {yieldData.filter(d => d.District === district).map(cropData => (
                        <li key={cropData.Crop}>
                            <span className="font-semibold">{cropData.Crop}:</span> {cropData.Yield} tonnes/hectare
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
