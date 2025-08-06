import { config } from 'dotenv';
config();

import '@/ai/flows/get-dashboard-data';
import '@/ai/flows/smart-crop-recommendations.ts';
import '@/ai/flows/identify-crop-flow';
import '@/ai/flows/analyze-crop-quality-flow';
import '@/ai/flows/get-detailed-analysis-flow';
