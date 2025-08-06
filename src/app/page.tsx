
'use client';

import { CropPricePredictor } from "@/components/crop-price-predictor";
import { RegionalMarketAnalysis } from "@/components/regional-market-analysis";
import { RegionalMarketAnalysisView } from "@/components/regional-market-analysis-view";
import { SmartCropRecommendations } from "@/components/smart-crop-recommendations";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";
import { useLanguage } from '@/hooks/use-language';
import { LanguageSwitcher } from "@/components/language-switcher";
import Link from "next/link";

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between p-4 lg:px-8">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2">
              <div className="bg-primary p-2 rounded-md">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">{t('title')}</span>
                <p className="text-sm text-gray-600">{t('subtitle')}</p>
              </div>
            </a>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <a href="#" className="text-sm font-semibold leading-6 text-gray-900">{t('dashboard')}</a>
            <Link href="/analytics" className="text-sm font-semibold leading-6 text-gray-900">{t('analytics')}</Link>
            <a href="https://whatsapp.com/channel/0029Van3ZFSBFLgWzBoJof27" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold leading-6 text-gray-900">{t('community')}</a>
            <Link href="/identify" className="text-sm font-semibold leading-6 text-gray-900">{t('identify_crop')}</Link>
            <Link href="/quality" className="text-sm font-semibold leading-6 text-gray-900">{t('crop_quality')}</Link>
          </div>
          <div className="flex lg:flex-1 lg:justify-end items-center gap-4">
             <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="relative isolate pt-14 lg:pt-20">
            <div
              className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
              aria-hidden="true"
            >
              <div
                className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#a8ff78] to-[#78ffd6] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                style={{
                  clipPath:
                    'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                }}
              />
            </div>
            <div className="py-24 sm:py-32 lg:py-40">
                <div className="container mx-auto px-6 lg:px-8">
                    <div className="max-w-2xl mx-auto text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl" dangerouslySetInnerHTML={{ __html: t('hero_title') }}>
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                           {t('hero_subtitle')}
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link href="/predict">
                                <Button size="lg" variant="gradient">
                                   {t('hero_button_primary')}
                                </Button>
                            </Link>
                            <Link href="/analytics" className="text-sm font-semibold leading-6 text-gray-900">
                                {t('hero_button_secondary')} <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div id="features" className="container mx-auto px-6 lg:px-8 mt-12 space-y-12">
            <RegionalMarketAnalysisView />
            <SmartCropRecommendations />
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">{t('deeper_analysis_title')}</h2>
              <Accordion type="single" collapsible defaultValue="item-1" className="space-y-8">
                <CropPricePredictor />
                <RegionalMarketAnalysis />
              </Accordion>
            </div>
        </div>
      </main>

      <footer className="bg-background border-t mt-16">
        <div className="container mx-auto py-6 px-6 lg:px-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {t('title')}. {t('footer_rights')}
        </div>
      </footer>
    </div>
  );
}
