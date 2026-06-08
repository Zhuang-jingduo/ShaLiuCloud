/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelpCircle, RefreshCw, Sprout, Landmark } from 'lucide-react';
import { Language } from '../types';

interface CultureHubProps {
  currentLang: Language;
}

export const CultureHub: React.FC<CultureHubProps> = ({ currentLang }) => {
  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h4 className="font-sans font-bold text-base text-stone-800 flex items-center space-x-1.5">
          <HelpCircle className="w-5 h-5 text-emerald-600" />
          <span>
            {currentLang === 'zh' ? '沙柳绿色贸易体系与生态机制' : 'Salix Microenvironmental Mechanisms'}
          </span>
        </h4>
        <p className="text-xs text-stone-400 mt-1 font-sans">
          {currentLang === 'zh'
            ? '理解沙柳在内蒙古治沙、生态农业以及国际碳中和循环中承担的重要角色。'
            : 'Understand the three-tier circular ecosystem linking local sandland and compliance carbon standards.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: Flat Coppicing */}
        <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 hover:border-stone-300 transition-all">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
            <RefreshCw className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <h5 className="font-sans font-bold text-xs sm:text-sm text-stone-800">
            {currentLang === 'zh' ? '1. 特殊的“平茬”再生机制' : '1. Flat-Coppicing Resiliency'}
          </h5>
          <p className="text-xs text-stone-500 font-sans mt-2 leading-relaxed">
            {currentLang === 'zh' ? (
              '沙柳是多年生小灌木，有“割而不死，不割自亡”的独特生存规律。必须每过3至4年人工平茬（全部砍平）一次。如果不割，枝叶枯萎后整株树会在10年内枯死。割下的沙柳废料正是清洁生物质颗粒与柳编工艺的生力军。'
            ) : (
              'Salix psammophila has a unique "cut to live" pattern. Branches must be fully clipped (coppiced) every 3-4 years. Leaving them causes the shrub to rot and die, while timely cutting initiates a thicker root system stabilizing the dunes.'
            )}
          </p>
        </div>

        {/* Card 2: Kubuqi ESG Model */}
        <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 hover:border-stone-300 transition-colors">
          <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
            <Sprout className="w-5 h-5" />
          </div>
          <h5 className="font-sans font-bold text-xs sm:text-sm text-stone-800">
            {currentLang === 'zh' ? '2. “政府+企业+牧民”库布齐模式' : '2. The Tripartite Kubuqi Ideal'}
          </h5>
          <p className="text-xs text-stone-500 font-sans mt-2 leading-relaxed">
            {currentLang === 'zh' ? (
              '库布齐沙漠治理荣获联合国环境规划署高度赞誉。模式主导将生态治理市场化：政府提供宏观政策、龙头企业提供科技手段，广大农牧民通过股份合作社获得平茬工人佣金、直接返薪，实现精准脱贫和持久生态。'
            ) : (
              'Acclaimed in international circles by the UNEP, the Kubuqi model monetizes ecological damage: combining policy backing, high-technology energy refineries, and pastoralist co-ops ensuring locals are paid for sand-grid maintenance.'
            )}
          </p>
        </div>

        {/* Card 3: Intangible Cultural Heritage */}
        <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 hover:border-stone-300 transition-all">
          <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center mb-3">
            <Landmark className="w-5 h-5" />
          </div>
          <h5 className="font-sans font-bold text-xs sm:text-sm text-stone-800">
            {currentLang === 'zh' ? '3. 鄂尔多斯非遗传统柳编' : '3. Intangible Wicker Heritage'}
          </h5>
          <p className="text-xs text-stone-500 font-sans mt-2 leading-relaxed">
            {currentLang === 'zh' ? (
              '内蒙古沙柳由于长期经受风沙、光照重，其一至二年生去皮剥柳条极度柔韧、不易变形断裂、具有优良的防霉特性。传统牧民柳编不添加胶合剂，采用中药烟熏和纯手工扣合编制，古朴苍劲，天然无甲醛。'
            ) : (
              'Peeled Salix rods exposed to extreme desert light develop extreme tensile strength and natural mould resistance. Handcrafted without adhesive binders, using traditional Chinese herbal smoke curing to create biodegradable goods.'
            )}
          </p>
        </div>

      </div>
    </div>
  );
};
