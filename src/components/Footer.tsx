/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language } from '../types';
import { Shrub, Shield, Leaf, Landmark } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
}

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  return (
    <footer className="bg-stone-50 border-t border-stone-200 mt-16 px-4 py-8 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Core nodes partner labels */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-8 border-b border-stone-200 text-xs">
          <div>
            <span className="text-stone-400 block text-[9.5px] uppercase font-mono font-bold">
              {currentLang === 'zh' ? '口岸关税与通关指导' : 'Customs Cleared Ports'}
            </span>
            <span className="font-semibold text-stone-700 mt-1 block">
              {currentLang === 'zh' ? '二连浩特海关 & 天津新港联运' : 'Erenhot Rail Port & Tianjin Seaport'}
            </span>
          </div>
          <div>
            <span className="text-stone-400 block text-[9.5px] uppercase font-mono font-bold">
              {currentLang === 'zh' ? '内蒙古造林归口单位' : 'Cooperative Authorities'}
            </span>
            <span className="font-semibold text-stone-700 mt-1 block">
              {currentLang === 'zh' ? '杭锦旗、达拉特旗及阿拉善牧业合作社' : 'Hanggin & Alxa Banner Forestry Unions'}
            </span>
          </div>
          <div>
            <span className="text-stone-400 block text-[9.5px] uppercase font-mono font-bold">
              {currentLang === 'zh' ? '碳核查核准机构' : 'Verification Protocols'}
            </span>
            <span className="font-semibold text-stone-700 mt-1 block">
              VCS Gold Standard ARR & CCER v4.3
            </span>
          </div>
          <div>
            <span className="text-stone-400 block text-[9.5px] uppercase font-mono font-bold">
              {currentLang === 'zh' ? '非遗手作认定单位' : 'Cultural Recognition'}
            </span>
            <span className="font-semibold text-stone-700 mt-1 block">
              {currentLang === 'zh' ? '鄂尔多斯非遗传统保护委员会' : 'UNESCO Intangible Heritage Association'}
            </span>
          </div>
        </div>

        {/* Brand identity & Disclaimers */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-stone-500">
          <div className="flex items-center space-x-2.5">
            <div className="p-1 bg-emerald-600 rounded-lg text-white">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="font-bold text-stone-800 leading-none">
                {currentLang === 'zh' ? '内蒙古沙柳交易中枢' : 'Salix Global Exchange'}
              </div>
              <span className="text-[10px] text-stone-400 block mt-1 font-mono">
                © 2026 Inner Mongolian Alxa-Ordos Ecological Consortium LLC.
              </span>
            </div>
          </div>

          <p className="max-w-md font-sans text-[10px] text-stone-400 leading-relaxed md:text-right">
            {currentLang === 'zh'
              ? '本交易平台除固定基本货品信息外，相关交易、合同拟定、绿化模拟数值均属数字沙盒仿真展示。旨在体现沙柳治理模式在国际碳中和循环中具备的高度先进性。'
              : 'Unless specified otherwise, calculated metrics, certificates, and contract generations are high-fidelity trading sandbox simulations mapping live actual ESG indicators.'}
          </p>
        </div>

      </div>
    </footer>
  );
};
