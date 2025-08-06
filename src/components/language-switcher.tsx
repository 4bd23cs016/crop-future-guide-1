
'use client';

import * as React from 'react';
import { Check, Languages } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/hooks/use-language';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Languages className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Select language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setLanguage('en')}>
          <Check className={cn('mr-2 h-4 w-4', language === 'en' ? 'opacity-100' : 'opacity-0')} />
          English
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('hi')}>
          <Check className={cn('mr-2 h-4 w-4', language === 'hi' ? 'opacity-100' : 'opacity-0')} />
          हिंदी (Hindi)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('ta')}>
          <Check className={cn('mr-2 h-4 w-4', language === 'ta' ? 'opacity-100' : 'opacity-0')} />
          தமிழ் (Tamil)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage('kn')}>
          <Check className={cn('mr-2 h-4 w-4', language === 'kn' ? 'opacity-100' : 'opacity-0')} />
          ಕನ್ನಡ (Kannada)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
