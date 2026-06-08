/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Globe, DollarSign, ShoppingBag, Leaf, HelpCircle } from 'lucide-react';
import { Language, Currency } from '../types';

interface HeaderProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  cartCount: number;
  onCartClick: () => void;
  onHelpClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLangChange,
  currentCurrency,
  onCurrencyChange,
  cartCount,
  onCartClick,
  onHelpClick,
}) => {
  const languageNames: Record<Language, string> = {
    zh: '简体中文',
    en: 'English',
    mn: 'Mōnggōl (ᠮᠣᠩᠭᠣᠯ)'
  };

  const currencyNames: Record<Currency, string> = {
    CNY: 'CNY (¥)',
    USD: 'USD ($)',
    EUR: 'EUR (€)'
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E7E5E4] px-4 py-3 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo & Mongolian Culture script */}
        <div className="flex items-center space-x-3.5">
          <div className="w-9 h-9 bg-[#88A085] rounded-lg flex items-center justify-center text-white font-semibold transition-transform hover:scale-105">
            <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45 flex items-center justify-center overflow-hidden">
              <Leaf className="w-2.5 h-2.5 text-white -rotate-45" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="font-sans font-bold text-lg md:text-xl text-[#1C1917] tracking-tight">
                {currentLang === 'zh' ? '沙柳云' : (currentLang === 'mn' ? 'ᠰᠠᠯᠢᠬᠤ ᠡᠭᠦᠯᠡ' : 'Salix Cloud')}
              </span>
              <span className="text-[10px] bg-[#E7EDEA] text-[#88A085] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                {currentLang === 'en' ? 'Eco-Trade' : '内蒙古生态'}
              </span>
            </div>
            <p className="text-[10px] text-[#A8A29E] font-mono tracking-wider mt-0.5 uppercase hidden md:block">
              {currentLang === 'zh' && 'ᠰᠠᠯᠢᠬᠤ ᠡᠭᠦᠯᠡ • Salix Cloud'}
              {currentLang === 'en' && 'ᠰᠠᠯᠢᠬᠤ ᠡᠭᠦᠯᠡ • 沙柳云'}
              {currentLang === 'mn' && '沙柳云 • Salix Cloud'}
            </p>
          </div>
        </div>

        {/* Dynamic Nav Actions */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          
          {/* Info Button */}
          <button
            onClick={onHelpClick}
            className="p-2 text-[#78716C] hover:bg-[#F5F5F4] hover:text-[#1C1917] rounded-lg font-mono text-xs flex items-center space-x-1.5 transition-all"
            title="Platform Information"
          >
            <HelpCircle className="w-4 h-4 text-[#88A085]" />
            <span className="hidden sm:inline font-sans font-medium">
              {currentLang === 'zh' && '平台引导'}
              {currentLang === 'en' && 'Guide'}
              {currentLang === 'mn' && 'ᠲᠠᠨᠢᠯᠴᠠᠭᠤᠯᠭ᠎ᠠ'}
            </span>
          </button>

          {/* Language Selector */}
          <div className="relative group">
            <button className="px-3 py-1.5 bg-[#F5F5F4] border border-[#E7E5E4]/80 text-[#1C1917] hover:bg-[#E7E5E4] rounded-lg text-xs font-sans font-medium flex items-center space-x-1.5 transition-all cursor-pointer">
              <Globe className="w-3.5 h-3.5 text-[#88A085]" />
              <span>{languageNames[currentLang]}</span>
            </button>
            <div className="absolute right-0 mt-1.5 w-44 bg-white border border-[#E7E5E4] rounded-xl shadow-lg py-1.5 hidden group-hover:block transition-all z-50">
              {(Object.keys(languageNames) as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLangChange(lang)}
                  className={`w-full text-left px-4 py-2 text-xs font-sans transition-colors ${
                    currentLang === lang
                      ? 'bg-[#E7EDEA] text-[#88A085] font-bold'
                      : 'text-[#78716C] hover:bg-[#FAFAF9] hover:text-[#1C1917]'
                  }`}
                >
                  {languageNames[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Currency Selector */}
          <div className="relative group">
            <button className="px-3 py-1.5 bg-[#F5F5F4] border border-[#E7E5E4]/80 text-[#1C1917] hover:bg-[#E7E5E4] rounded-lg text-xs font-mono font-medium flex items-center space-x-1 transition-all cursor-pointer">
              <span className="text-[#88A085] font-bold text-xs">$</span>
              <span>{currentCurrency}</span>
            </button>
            <div className="absolute right-0 mt-1.5 w-32 bg-white border border-[#E7E5E4] rounded-xl shadow-lg py-1.5 hidden group-hover:block transition-all z-50">
              {(Object.keys(currencyNames) as Currency[]).map((curr) => (
                <button
                  key={curr}
                  onClick={() => onCurrencyChange(curr)}
                  className={`w-full text-left px-4 py-2 text-xs font-mono transition-colors ${
                    currentCurrency === curr
                      ? 'bg-[#E7EDEA] text-[#88A085] font-bold'
                      : 'text-[#78716C] hover:bg-[#FAFAF9]'
                  }`}
                >
                  {currencyNames[curr]}
                </button>
              ))}
            </div>
          </div>

          {/* Cart Trigger */}
          <button
            onClick={onCartClick}
            className="relative px-3.5 py-1.5 bg-[#88A085] hover:bg-[#728b6f] text-white rounded-lg text-xs font-sans font-semibold flex items-center space-x-2 shadow-sm transition-transform active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">
              {currentLang === 'zh' && '交易篮'}
              {currentLang === 'en' && 'Trading Cart'}
              {currentLang === 'mn' && 'ᠰᠠᠭᠤᠯᠭ᠎᠎ᠠ'}
            </span>
            {cartCount > 0 && (
              <span className="bg-white text-[#88A085] font-mono font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center transition-all animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
};
