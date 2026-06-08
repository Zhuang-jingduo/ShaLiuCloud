/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { TRADING_LEDGER } from '../data/products';
import { Landmark, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

interface LedgerTickerProps {
  currentLang: Language;
  extraDeals: { cooperative: string; co2Offset: number; val: number; buyer: string; date: string }[];
}

export const LedgerTicker: React.FC<LedgerTickerProps> = ({ currentLang, extraDeals }) => {
  const [tickerIndex, setTickerIndex] = useState<number>(0);

  // Pool default ledger + any user-simulated deals
  const formattedExtra = extraDeals.map((d, idx) => ({
    id: `custom-tx-${idx}`,
    buyer: d.buyer,
    country: 'GLOBAL',
    category: 'carbon',
    amount: `${d.co2Offset.toLocaleString()} tCO₂e`,
    val: `${d.val} Units`,
    date: d.date
  }));

  const allLedgers = [...formattedExtra, ...TRADING_LEDGER];

  useEffect(() => {
    if (allLedgers.length <= 1) return;
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % allLedgers.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [allLedgers.length]);

  const activeTx = allLedgers[tickerIndex] || TRADING_LEDGER[0];

  return (
    <div className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 overflow-hidden transition-all">
      
      {/* Label stamp */}
      <div className="flex items-center space-x-2 flex-shrink-0">
        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
        <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 font-bold flex items-center space-x-1">
          <Landmark className="w-3.5 h-3.5" />
          <span>{currentLang === 'zh' ? '口岸交易即时广播' : 'Live Ledger Bulletin'}</span>
        </span>
      </div>

      {/* Sliding Ticker Frame */}
      <div className="flex-1 overflow-hidden min-h-[30px] flex items-center">
        <div 
          key={tickerIndex}
          className="flex items-center justify-start flex-wrap gap-x-3 gap-y-1 text-xs font-sans transition-all duration-500 ease-out animate-fade-in"
        >
          {/* Party logo flag */}
          <span className="font-mono text-[9.5px] bg-stone-200 text-stone-700 px-1.5 py-0.5 rounded font-bold">
            {activeTx.country}
          </span>
          
          <span className="font-semibold text-stone-800">
            {activeTx.buyer}
          </span>

          <span className="text-stone-400">
            {currentLang === 'zh' ? '成交了' : 'acquired'}
          </span>

          <span className="font-mono font-bold text-emerald-700">
            {activeTx.amount}
          </span>
          
          <span className="text-stone-400">
            ({activeTx.category})
          </span>

          <span className="text-stone-300">|</span>

          <span className="font-sans text-[10px] text-stone-400">
            {activeTx.date}
          </span>
        </div>
      </div>

      {/* Certificate guarantee Badge */}
      <div className="flex items-center space-x-1.5 text-[10px] text-stone-400 bg-white px-2 py-0.5 rounded-md border border-stone-100 self-start sm:self-auto flex-shrink-0">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        <span>{currentLang === 'zh' ? '口岸关税及区块链登记背书' : 'Customs Cleared'}</span>
      </div>

    </div>
  );
};
