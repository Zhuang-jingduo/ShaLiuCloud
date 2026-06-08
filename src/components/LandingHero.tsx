/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Compass, Sparkles, Sprout, Leaf } from 'lucide-react';
import { Language } from '../types';

interface LandingHeroProps {
  currentLang: Language;
  onExploreClick: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  currentLang,
  onExploreClick
}) => {
  return (
    <div className="bg-gradient-to-br from-white to-[#FAFAF9] border border-[#E7E5E4] rounded-2xl p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-sm transition-all hover:border-[#D6D3D1]">
      
      {/* Absolute geographic background mesh */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 select-none pointer-events-none hidden md:block">
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#78716C]">
          <circle cx="50" cy="50" r="40" stroke="currentColor" fill="none" strokeWidth="0.5" strokeDasharray="3 3" />
          <path d="M 10 50 L 90 50 M 50 10 L 50 90" stroke="currentColor" strokeWidth="0.2" />
        </svg>
      </div>

      <div className="max-w-3xl space-y-4 sm:space-y-5 relative z-10">
        
        {/* Ecological campaign badge */}
        <div className="inline-flex items-center space-x-1.5 bg-[#E7EDEA] border border-[#88A085]/30 text-[#88A085] px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wide">
          <Leaf className="w-3.5 h-3.5 text-[#88A085] animate-pulse" />
          <span>
            {currentLang === 'zh' ? '内蒙古“三北防护林”重大示范特许交易平台' : 'Inner Mongolia "Three-North" Forest Protection Alliance'}
          </span>
        </div>

        <h1 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl text-[#1C1917] tracking-tight leading-tight">
          {currentLang === 'zh' ? (
            <>
              绿锁流沙 • 碳汇全球 <span className="text-[#88A085] block mt-1">内蒙古沙柳生态交易平台</span>
            </>
          ) : (
            <>
              Green the Desert, <span className="text-[#88A085]">Offset Globally.</span>
              <span className="text-[#1C1917] block text-2xl sm:text-3xl font-extrabold mt-1.5">Inner Mongolia Salix Carbon & Biomass Exchange</span>
            </>
          )}
        </h1>

        <p className="text-[#78716C] text-xs sm:text-sm leading-relaxed max-w-2xl font-sans font-medium">
          {currentLang === 'zh' ? (
            '沙柳是治沙治荒的生态急先锋，平茬其多余碎屑能转化高能环保生物质。我们通过国际碳汇、耐旱种苗交易、传统手作柳编合作社等三位一体，打造连接国际市场与内蒙古杭锦、乌审、达拉特等牧民合作联合体的扁平化绿色贸易链条。'
          ) : (
            'Salix (Sand Willow) is the core weapon in Inner Mongolia combating sandy windlands. By harvesting its sustainable branches (coppicing), local herders feed clean energy generators, manufacture intangible wicker crafts, and sell certified voluntary ESG offsets to global compliance buyers.'
          )}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={onExploreClick}
            className="px-5 py-2.5 bg-[#88A085] hover:bg-[#728b6f] text-white rounded-xl text-xs font-sans font-bold flex items-center space-x-1.5 transition-transform active:scale-95 cursor-pointer shadow-sm"
          >
            <Compass className="w-4 h-4 text-white" />
            <span>
              {currentLang === 'zh' ? '选购固沙物资 & 碳汇' : 'Browse Salix & Carbon Offsets'}
            </span>
          </button>
          
          <div className="flex items-center space-x-1.5 text-[11px] text-[#78716C] font-mono">
            <span className="w-2 h-2 bg-[#88A085] rounded-full inline-block animate-ping" />
            <span>
              {currentLang === 'zh' ? '57+ 牧民绿化合作社在线托管中' : '57+ Herders Co-ops active on ledger'}
            </span>
          </div>
        </div>

        {/* Flat styled statistical bento cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-[#E7E5E4]">
          <div className="bg-white border border-[#E7E5E4] p-4 rounded-xl shadow-xs transition-shadow hover:shadow-sm">
            <span className="text-[10px] text-[#A8A29E] font-mono block uppercase tracking-wider mb-1">
              {currentLang === 'zh' ? '累计流沙治理' : 'Stable Dunes Area'}
            </span>
            <span className="text-[#1C1917] font-extrabold text-base sm:text-lg font-mono">
              1,245,600 {currentLang === 'zh' ? '亩' : 'mu'}
            </span>
          </div>

          <div className="bg-white border border-[#E7E5E4] p-4 rounded-xl shadow-xs transition-shadow hover:shadow-sm">
            <span className="text-[10px] text-[#A8A29E] font-mono block uppercase tracking-wider mb-1">
              {currentLang === 'zh' ? '共抵扣二氧化碳' : 'CO₂ Abated Total'}
            </span>
            <span className="text-[#88A085] font-extrabold text-base sm:text-lg font-mono">
              156,700 {currentLang === 'zh' ? '吨' : 'tons'}
            </span>
          </div>

          <div className="bg-white border border-[#E7E5E4] p-4 rounded-xl shadow-xs transition-shadow hover:shadow-sm">
            <span className="text-[10px] text-[#A8A29E] font-mono block uppercase tracking-wider mb-1">
              {currentLang === 'zh' ? '已发放牧民分红' : 'Herders Wages Paid'}
            </span>
            <span className="text-[#1C1917] font-extrabold text-base sm:text-lg font-mono">
              ¥18.4M+
            </span>
          </div>

          <div className="bg-white border border-[#E7E5E4] p-4 rounded-xl shadow-xs transition-shadow hover:shadow-sm">
            <span className="text-[10px] text-[#A8A29E] font-mono block uppercase tracking-wider mb-1">
              {currentLang === 'zh' ? '国际客户评级' : 'Global Client Rating'}
            </span>
            <span className="text-[#88A085] font-extrabold text-base sm:text-lg font-mono">
              ★ 4.98 / AAA
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
