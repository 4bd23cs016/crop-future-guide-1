
'use client';

import { DetailedAnalysis } from "@/components/detailed-analysis";
import { Leaf } from "lucide-react";
import { useLanguage } from '@/hooks/use-language';
import { LanguageSwitcher } from "@/components/language-switcher";
import Link from "next/link";

export default function SuggestionsPage() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between p-4 lg:px-8">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
              <div className="bg-primary p-2 rounded-md">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">{t('title')}</span>
                <p className="text-sm text-gray-600">{t('subtitle')}</p>
              </div>
            </Link>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <Link href="/" className="text-sm font-semibold leading-6 text-gray-900">{t('dashboard')}</Link>
            <Link href="/analytics" className="text-sm font-semibold leading-6 text-gray-900">{t('analytics')}</Link>
            <a href="https://whatsapp.com/channel/0029Van3ZFSBFLgWzBoJof27" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold leading-6 text-gray-900">{t('community')}</a>
            <Link href="/identify" className="text-sm font-semibold leading-6 text-gray-900">{t('identify_crop')}</Link>
            <Link href="/quality" className="text-sm font-semibold leading-6 text-gray-900">{t('crop_quality')}</Link>
            <Link href="/suggestions" className="text-sm font-semibold leading-6 text-gray-900">{t('suggestions')}</Link>
          </div>
          <div className="flex lg:flex-1 lg:justify-end items-center gap-4">
             <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 lg:px-8 py-8 flex items-center justify-center">
        <div className="w-full max-w-4xl">
            <DetailedAnalysis showCropNameInput={false} showLandSizeInput={false} />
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
