/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Trees, Network, Sparkles, MapPin, Info } from 'lucide-react';
import { Language, Currency } from '../types';
import { DESERT_REGIONS } from '../data/products';

interface LocalMapProps {
  currentLang: Language;
  currency: Currency;
  onPlantSuccess: (tonsCarbon: number, name: string) => void;
}

export const InnerMongoliaMap: React.FC<LocalMapProps> = ({
  currentLang,
  onPlantSuccess
}) => {
  const [selectedZone, setSelectedZone] = useState<string>('kubuqi');
  const [virtualPlantCount, setVirtualPlantCount] = useState<number>(500);
  const [isGreening, setIsGreening] = useState<boolean>(false);
  
  // Track visual greenness per desert zone (extends the baseline achievedGreen)
  const [extraGreen, setExtraGreen] = useState<Record<string, number>>({
    kubuqi: 0,
    maowusu: 0,
    alxa: 0,
    hunshandake: 0
  });

  const activeZoneData = DESERT_REGIONS.find(d => d.id === selectedZone) || DESERT_REGIONS[0];

  const handleVirtualPlant = () => {
    if (virtualPlantCount <= 0) return;
    setIsGreening(true);

    setTimeout(() => {
      // Calculate carbon sequestered: each virtual plant sequesteres approx 12.5 kg CO2 over lifetime
      const tonsOffset = (virtualPlantCount * 12.5) / 1000;
      
      setExtraGreen((prev) => ({
        ...prev,
        [selectedZone]: Math.min(prev[selectedZone] + virtualPlantCount / 100, 15) // cap at +15% extra greenness
      }));
      
      onPlantSuccess(tonsOffset, activeZoneData.name[currentLang]);
      setIsGreening(false);
    }, 1200);
  };

  // Base colors representing sand control status
  const getDesertColor = (zoneId: string, isSelected: boolean) => {
    const extra = extraGreen[zoneId] || 0;
    
    // Alxa: mostly sand. Maowusu: highly green.
    let baseGreen = 30; // default
    if (zoneId === 'maowusu') baseGreen = 75;
    if (zoneId === 'kubuqi') baseGreen = 55;
    if (zoneId === 'hunshandake') baseGreen = 62;
    if (zoneId === 'alxa') baseGreen = 28;

    const totalGreen = Math.min(baseGreen + extra * 3, 98);

    // Dynamic light color transition from warm sandy-beige to beautiful sage-willow green (#88A085)
    // Sage green target: RGB (136, 160, 133). Sandy target: RGB (245, 235, 224)
    const factor = totalGreen / 100;
    const r = Math.round(248 - factor * 112);
    const g = Math.round(230 - factor * 70);
    const b = Math.round(210 - factor * 77);

    if (isSelected) {
      // Slightly more vibrant/highlighted version when selected
      return `rgb(${Math.max(0, r - 12)}, ${Math.max(0, g + 8)}, ${Math.max(0, b - 15)})`;
    }
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 sm:p-6 shadow-sm transition-all hover:border-[#D6D3D1]">
      
      {/* Title & Description */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-[#88A085] rounded-full" />
            <h3 className="font-sans font-bold text-lg text-[#1C1917]">
              {currentLang === 'zh' ? '内蒙古沙柳治沙示范分布图' : 'Inner Mongolia Salix Greening Hub'}
            </h3>
          </div>
          <p className="text-xs text-[#78716C] mt-1 font-sans font-medium">
            {currentLang === 'zh' 
              ? '点击沙区地带查看平茬绿化成绩，模拟投放优质沙柳，见证荒漠变温床。' 
              : 'Interact with desert zones to view greening progress and simulate planting Salix blocks.'}
          </p>
        </div>

        {/* Global Stats bar */}
        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-4 bg-[#F5F5F4] p-2.5 rounded-xl border border-[#E7E5E4]/80">
          <div className="text-center sm:text-left px-2">
            <div className="text-[10px] uppercase tracking-wider font-mono text-[#A8A29E] font-bold">
              {currentLang === 'zh' ? '治沙成效' : 'Greened Rate'}
            </div>
            <div className="text-sm font-bold text-[#88A085]">62.8% ↑</div>
          </div>
          <div className="h-6 w-px bg-[#E7E5E4] hidden sm:block" />
          <div className="text-center sm:text-left px-2">
            <div className="text-[10px] uppercase tracking-wider font-mono text-[#A8A29E] font-bold">
              {currentLang === 'zh' ? '合作社总计' : 'Cooperatives'}
            </div>
            <div className="text-sm font-bold text-[#1C1917]">57 Co-ops</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Geographic Illustration Section */}
        <div className="lg:col-span-7 bg-[#FAFAF9] border border-[#E7E5E4] rounded-xl p-4 flex flex-col items-center justify-center relative min-h-[300px] overflow-hidden">
          
          {/* Compass grid background accents */}
          <div className="absolute top-4 left-4 font-mono text-[9px] text-[#A8A29E] select-none">
            LAT: 40°20′N - 42°30′N<br />
            LON: 106°10′E - 112°50′E
          </div>
          <div className="absolute bottom-4 right-4 text-[10px] font-sans text-[#78716C] flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#88A085]" />
            <span className="font-medium">{currentLang === 'zh' ? '国家三北防护林示范带' : 'Three-North Shelter Forest System'}</span>
          </div>

          {/* SVG Map Container */}
          <svg viewBox="0 0 800 350" className="w-full max-w-full h-auto z-10">
            {/* Outline route lines of Yellow River "Great Bend" (几字湾) of Inner Mongolia */}
            <path
              d="M 120 280 C 120 240, 180 180, 240 180 C 310 180, 310 280, 360 280 C 400 280, 420 200, 480 200"
              fill="none"
              stroke="#D0E3F3"
              strokeWidth="14"
              strokeLinecap="round"
              className="opacity-70"
            />
            <path
              d="M 120 280 C 120 240, 180 180, 240 180 C 310 180, 310 280, 360 280 C 400 280, 420 200, 480 200"
              fill="none"
              stroke="#8EAEC6"
              strokeWidth="2"
              strokeDasharray="6 3"
              strokeLinecap="round"
              className="opacity-90"
            />
            {/* Label for Yellow River Loop */}
            <text x="210" y="165" fill="#5F88A5" fontSize="11" fontWeight="600" className="opacity-80 font-sans tracking-wider">
              {currentLang === 'zh' ? '黄河几字弯治沙带' : 'Yellow River Great Bend'}
            </text>

            {/* Zone 1: Alxa (West side) */}
            <g
              onClick={() => setSelectedZone('alxa')}
              className="cursor-pointer group transition-all"
            >
              <ellipse
                cx="150"
                cy="230"
                rx="85"
                ry="55"
                fill={getDesertColor('alxa', selectedZone === 'alxa')}
                stroke={selectedZone === 'alxa' ? '#88A085' : '#E7E5E4'}
                strokeWidth={selectedZone === 'alxa' ? '3' : '1.5'}
                className="transition-all duration-500"
              />
              <circle cx="150" cy="230" r="4" fill="#88A085" className="animate-ping" />
              <text x="110" y="235" fill="#1C1917" fontSize="13" fontWeight="bold">
                {currentLang === 'zh' ? '阿拉善沙区' : 'Alxa Desert'}
              </text>
              <text x="110" y="250" fill="#88A085" fontSize="9" className="font-mono font-bold">
                Green: {Math.round(38 + (extraGreen.alxa || 0) * 3)}%
              </text>
            </g>

            {/* Zone 2: Kubuqi (Middle West) */}
            <g
              onClick={() => setSelectedZone('kubuqi')}
              className="cursor-pointer group transition-all"
            >
              <ellipse
                cx="310"
                cy="210"
                rx="70"
                ry="40"
                fill={getDesertColor('kubuqi', selectedZone === 'kubuqi')}
                stroke={selectedZone === 'kubuqi' ? '#88A085' : '#E7E5E4'}
                strokeWidth={selectedZone === 'kubuqi' ? '3' : '1.5'}
                className="transition-all duration-500"
              />
              <circle cx="310" cy="210" r="4" fill="#88A085" className="animate-ping" />
              <text x="280" y="212" fill="#1C1917" fontSize="13" fontWeight="bold">
                {currentLang === 'zh' ? '库布齐沙漠' : 'Kubuqi'}
              </text>
              <text x="280" y="227" fill="#88A085" fontSize="9" className="font-mono font-bold">
                Green: {Math.round(53 + (extraGreen.kubuqi || 0) * 3)}%
              </text>
            </g>

            {/* Zone 3: Maowusu (Middle South, below Kubuqi) */}
            <g
              onClick={() => setSelectedZone('maowusu')}
              className="cursor-pointer group"
            >
              <ellipse
                cx="370"
                cy="285"
                rx="65"
                ry="45"
                fill={getDesertColor('maowusu', selectedZone === 'maowusu')}
                stroke={selectedZone === 'maowusu' ? '#88A085' : '#E7E5E4'}
                strokeWidth={selectedZone === 'maowusu' ? '3' : '1.5'}
                className="transition-all duration-500"
              />
              <circle cx="370" cy="285" r="4" fill="#88A085" className="animate-ping" />
              <text x="335" y="285" fill="#1C1917" fontSize="13" fontWeight="bold">
                {currentLang === 'zh' ? '毛乌素沙地' : 'Maowusu'}
              </text>
              <text x="335" y="300" fill="#88A085" fontSize="9" className="font-mono font-bold">
                Green: {Math.round(93 + (extraGreen.maowusu || 0) * 3)}%
              </text>
            </g>

            {/* Zone 4: Hunshandake (East side) */}
            <g
              onClick={() => setSelectedZone('hunshandake')}
              className="cursor-pointer group"
            >
              <ellipse
                cx="580"
                cy="170"
                rx="80"
                ry="50"
                fill={getDesertColor('hunshandake', selectedZone === 'hunshandake')}
                stroke={selectedZone === 'hunshandake' ? '#88A085' : '#E7E5E4'}
                strokeWidth={selectedZone === 'hunshandake' ? '3' : '1.5'}
                className="transition-all duration-500"
              />
              <circle cx="580" cy="170" r="4" fill="#88A085" className="animate-ping" />
              <text x="540" y="172" fill="#1C1917" fontSize="13" fontWeight="bold">
                {currentLang === 'zh' ? '浑善达克' : 'Hunshandake'}
              </text>
              <text x="540" y="187" fill="#88A085" fontSize="9" className="font-mono font-bold">
                Green: {Math.round(65 + (extraGreen.hunshandake || 0) * 3)}%
              </text>
            </g>

            {/* Visual pointers/Legend */}
            <rect x="520" y="15" width="260" height="75" rx="10" fill="#FFFFFF" fillOpacity="0.95" stroke="#E7E5E4" strokeWidth="1" />
            <text x="535" y="35" fill="#88A085" fontSize="11" fontWeight="bold">
              {currentLang === 'zh' ? '☘️ 地理沙化治理标识' : '☘️ Ecological Sandbox Legend'}
            </text>
            <circle cx="545" cy="53" r="5" fill="#EAD9BA" />
            <text x="560" y="56" fill="#78716C" fontSize="9.5" fontWeight="500">
              {currentLang === 'zh' ? '流沙地带 / Sand Dunes' : 'Uncontrolled Mobile Sand'}
            </text>
            <circle cx="545" cy="71" r="5" fill="#88A085" />
            <text x="560" y="74" fill="#78716C" fontSize="9.5" fontWeight="500">
              {currentLang === 'zh' ? '沙柳绿色固沙带 / Salix Greened' : 'Salix Carbon Stabilized'}
            </text>
          </svg>

          {/* Sandbox overlay floating feedback */}
          {isGreening && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="absolute inset-0 bg-emerald-950/25 flex flex-col items-center justify-center backdrop-blur-[1px] z-30 rounded-xl"
            >
              <div className="bg-white/95 border border-emerald-500 rounded-2xl p-4 shadow-xl flex items-center space-x-3 text-emerald-800 animate-bounce">
                <Sparkles className="w-5 h-5 text-emerald-600 animate-spin" />
                <span className="font-sans font-bold text-xs">
                  {currentLang === 'zh' ? `正在鄂尔多斯高原播种沙柳...` : `Greening the Desert Lands...`}
                </span>
              </div>
            </motion.div>
          )}

        </div>

        {/* Informative Bento Sidebar Section */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="bg-[#FAFAF9] border border-[#E7E5E4] rounded-xl p-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] bg-[#E7E5E4] text-[#1C1917] px-2 py-0.5 rounded font-mono font-bold uppercase">
                  {selectedZone.toUpperCase()} REGION
                </span>
                <h4 className="font-sans font-bold text-base text-[#1C1917] mt-1">
                  {activeZoneData.name[currentLang]}
                </h4>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-[#A8A29E] font-mono font-bold uppercase">
                  {currentLang === 'zh' ? '已治理绿化' : 'Current Veg'}
                </div>
                <div className="text-sm font-black text-[#88A085] font-mono">
                  {Math.round(parseFloat(activeZoneData.achievedGreen) + (extraGreen[selectedZone] || 0) * 3)}%
                </div>
              </div>
            </div>

            <p className="text-xs text-[#78716C] font-sans mt-3 leading-relaxed border-t border-[#E7E5E4]/80 pt-2.5 font-medium">
              {activeZoneData.facts[currentLang]}
            </p>

            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[#E7E5E4]/80 text-xs">
              <div>
                <span className="text-[#A8A29E] block text-[9.5px] font-bold">
                  {currentLang === 'zh' ? '牧民合作联社' : 'Local Co-ops'}
                </span>
                <span className="font-sans font-bold text-[#1C1917]">{activeZoneData.coopsCount} 个合作组织</span>
              </div>
              <div>
                <span className="text-[#A8A29E] block text-[9.5px] font-bold">
                  {currentLang === 'zh' ? '在册固沙林总面积' : 'Active Salix Area'}
                </span>
                <span className="font-sans font-bold text-[#1C1917]">{activeZoneData.activeSalixArea}</span>
              </div>
            </div>
          </div>

          {/* Greening Simulator Sandbox Card */}
          <div className="bg-[#E7EDEA]/45 border border-[#88A085]/30 rounded-xl p-4">
            <h4 className="font-sans font-bold text-xs text-[#1C1917] flex items-center space-x-1.5 font-semibold">
              <Trees className="w-4 h-4 text-[#88A085]" />
              <span>{currentLang === 'zh' ? '沙区数字碳汇与平茬模拟器' : 'Digital Planting Sandbox'}</span>
            </h4>
            <p className="text-[11px] text-[#78716C] mt-1 font-medium leading-relaxed">
              {currentLang === 'zh' 
                ? '支持虚拟扩种。输入株数并执行，可立即增加所选沙地的绿色覆盖率、产生模拟碳汇，模拟交易。'
                : 'Seed virtual Salix trees inside the sandbox to visually enhance vegetation curves and generate ecological data.'}
            </p>

            <div className="mt-3.5 flex items-center space-x-2">
              <div className="relative flex-1">
                <input
                  type="number"
                  value={virtualPlantCount}
                  onChange={(e) => setVirtualPlantCount(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-1.5 bg-white border border-[#E7E5E4] rounded-lg text-xs font-mono text-[#1C1917] focus:outline-none focus:border-[#88A085] focus:ring-1 focus:ring-[#88A085]"
                  placeholder="500"
                  min="1"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-[#A8A29E] font-bold">
                  {currentLang === 'zh' ? '株' : 'plants'}
                </span>
              </div>
              
              <button
                type="button"
                onClick={handleVirtualPlant}
                disabled={isGreening}
                className="bg-[#88A085] hover:bg-[#728b6f] text-white font-sans font-bold px-4 py-1.5 rounded-lg text-xs flex items-center space-x-1.5 transition-colors disabled:opacity-50 select-none cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-white" />
                <span>
                  {currentLang === 'zh' ? '执行种植' : 'Seed Sandbox'}
                </span>
              </button>
            </div>
            
            {/* Informational badge */}
            <div className="mt-3 flex items-center space-x-1.5 text-[10px] text-[#78716C]">
              <Info className="w-3.5 h-3.5 flex-shrink-0 text-[#88A085]" />
              <span className="font-medium">
                {currentLang === 'zh' 
                  ? '注：每虚拟种植 100株 能够抵扣约 1.25吨 二氧化碳，并为牧民增加平茬收入。' 
                  : 'Info: Every 100 virtual plants equals roughly 1.25 tCO₂e locked in soils.'}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
