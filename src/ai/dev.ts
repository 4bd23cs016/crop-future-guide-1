import { config } from 'dotenv';
config();

import '@/ai/flows/predict-crop-price.ts';
import '@/ai/flows/suggest-optimal-crop.ts';
import '@/ai/flows/regional-market-analysis.ts';
import '@/ai/flows/smart-crop-recommendations.ts';
