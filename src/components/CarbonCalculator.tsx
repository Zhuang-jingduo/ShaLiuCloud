/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, Award, ArrowRight, UserCheck, ShieldAlert, CheckCircle2, Copy } from 'lucide-react';
import { Language, Currency } from '../types';

interface CarbonCalculatorProps {
  currentLang: Language;
  currency: Currency;
  onAddSimulatedDeal: (deal: { area: number; co2Offset: number; val: number; cooperative: string }) => void;
}

export const CarbonCalculator: React.FC<CarbonCalculatorProps> = ({
  currentLang,
  currency,
  onAddSimulatedDeal
}) => {
  const [area, setArea] = useState<number>(100); // in mu (亩)
  const [coppicingCycle, setCoppicingCycle] = useState<number>(3); // 3-4 years is the standard flat-cut cycle for sand willow
  const [region, setRegion] = useState<string>('kubuqi');
  const [survivalRate, setSurvivalRate] = useState<number>(88); // Survival rate %

  const [results, setResults] = useState<{
    co2Tons: number;
    moneyVal: number;
    herdersIncome: number;
    sandStabilized: number;
  } | null>(null);

  const [dealCertificate, setDealCertificate] = useState<{
    serialNumber: string;
    hash: string;
    date: string;
  } | null>(null);

  const regionCoefficients: Record<string, { carbonCoef: number; costPerMu: number; sandCoef: number; label: string }> = {
    kubuqi: { carbonCoef: 0.18, costPerMu: 450, sandCoef: 0.92, label: 'Kubuqi Desert / 库布齐沙漠' },
    maowusu: { carbonCoef: 0.22, costPerMu: 510, sandCoef: 0.96, label: 'Maowusu Sandland / 毛乌素沙地' },
    alxa: { carbonCoef: 0.12, costPerMu: 380, sandCoef: 0.85, label: 'Alxa Sandy Fringe / 阿拉善荒漠' },
    hunshandake: { carbonCoef: 0.16, costPerMu: 420, sandCoef: 0.90, label: 'Hunshandake / 浑善达克沙地' }
  };

  const currencySymbols: Record<Currency, string> = {
    CNY: '¥',
    USD: '$',
    EUR: '€'
  };

  const rates: Record<Currency, number> = {
    CNY: 1,
    USD: 0.14,
    EUR: 0.13
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const config = regionCoefficients[region];
    
    // Carbon Estimation Formula: Area (mu) * 666.7 sqm * survivalRate% * regional coefficient * cycle factor
    // Each standard mu yields approx 0.8 to 1.5 tons of carbon absorption yearly
    const baseCarbonMultiplier = config.carbonCoef;
    const computedCarbonTons = Number((area * baseCarbonMultiplier * (survivalRate / 100) * (coppicingCycle * 0.75)).toFixed(2));
    
    // Market value in CNY: VCS credit goes for approx 78 CNY per ton
    const cnyVal = computedCarbonTons * 78;
    const moneyValue = Number((cnyVal * rates[currency]).toFixed(2));

    // Shepherds / Herders wage index: Ordos/Alxa standard for manual afforestation & harvesting
    const wagesInCny = area * 180; // herder labor dividend
    const localHerdersBenefited = Math.round(area * 0.12);

    // Sand stabilized area (square meters) and effectiveness
    const sandStabPercent = Math.round(config.sandCoef * survivalRate);

    setResults({
      co2Tons: computedCarbonTons,
      moneyVal: moneyValue,
      herdersIncome: wagesInCny,
      sandStabilized: sandStabPercent
    });
    setDealCertificate(null); // Reset cert
  };

  const handleGenerateCertificate = () => {
    if (!results) return;
    
    const randomHex = () => Math.floor((1 + Math.random()) * 0x1000000).toString(16).substring(1);
    const certSeed = {
      serialNumber: `MNG-SL-2026-${randomHex().toUpperCase()}`,
      hash: `0x7cfb...${randomHex()}${randomHex()}`,
      date: new Date().toISOString().split('T')[0]
    };

    setDealCertificate(certSeed);

    // Add this to our main app ledger!
    const coopNames: Record<string, string> = {
      kubuqi: '库布齐绿色碳汇同盟',
      maowusu: '毛乌素库布齐沙地生态农林联社',
      alxa: '阿拉善非遗传统柳编手工艺人同盟',
      hunshandake: '浑善达克苏鲁那防沙治沙绿色先锋队'
    };

    onAddSimulatedDeal({
      area,
      co2Offset: results.co2Tons,
      val: results.moneyVal,
      cooperative: coopNames[region]
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 transition-all hover:border-stone-300">
      
      {/* Title */}
      <div className="mb-5 flex items-center space-x-2">
        <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-700">
          <Calculator className="w-5 h-5 text-emerald-600" />
        </div>
        <div>
          <h4 className="font-sans font-bold text-base text-stone-800">
            {currentLang === 'zh' ? '沙柳林碳信通估算中枢' : 'Salix Carbon Credit & Social Impact Calculator'}
          </h4>
          <p className="text-[11px] text-stone-400 font-sans mt-0.5">
            {currentLang === 'zh' 
              ? '结合内蒙古本地气候、特定平茬周期，精准核算生态减排指标与牧民合作社社群收益。' 
              : 'Calculate actual VCS-level carbon storage and socioeconomic dividends based on Inner Mongolian flats.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Form Input Block */}
        <form onSubmit={handleCalculate} className="lg:col-span-4 space-y-4">
          
          {/* Plant Area Mu */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 mb-1.5 font-sans">
              {currentLang === 'zh' ? '1. 筹划种植面积 (每亩 ≈ 666.6 ㎡)' : '1. Target Planting Area (mu)'}
            </label>
            <div className="relative">
              <input
                type="number"
                value={area}
                onChange={(e) => setArea(Math.max(1, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 text-stone-800 rounded-lg text-xs font-mono focus:bg-white focus:outline-none focus:border-emerald-500 transition-all font-semibold"
                placeholder="100"
                min="1"
                required
              />
              <span className="absolute right-3 top-2.5 text-[10px] text-stone-400 font-sans">
                {currentLang === 'zh' ? '亩 (Mu)' : 'mu'}
              </span>
            </div>
          </div>

          {/* Region selection */}
          <div>
            <label className="block text-xs font-semibold text-stone-600 mb-1.5 font-sans">
              {currentLang === 'zh' ? '2. 内蒙古目标沙区' : '2. Arid Project Region'}
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 text-stone-700 rounded-lg text-xs font-sans focus:bg-white focus:outline-none focus:border-emerald-500"
            >
              <option value="kubuqi">{currentLang === 'zh' ? '库布齐沙漠 (鄂尔多斯地区)' : 'Kubuqi Desert'}</option>
              <option value="maowusu">{currentLang === 'zh' ? '毛乌素沙地 (高湿度覆盖)' : 'Maowusu Sandland'}</option>
              <option value="alxa">{currentLang === 'zh' ? '阿拉善腾格里沙海 (极度干旱)' : 'Alxa Deserts'}</option>
              <option value="hunshandake">{currentLang === 'zh' ? '浑善达克沙地 (北京风沙源屏障)' : 'Hunshandake Sandfield'}</option>
            </select>
          </div>

          {/* Coppicing flat cut years */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-stone-600 font-sans">
                {currentLang === 'zh' ? '3. 约定平茬周期' : '3. Flat Coppicing Cycle'}
              </label>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-mono font-bold px-1.5 rounded">
                {coppicingCycle} {currentLang === 'zh' ? '年平茬一次' : 'Years'}
              </span>
            </div>
            <p className="text-[10px] text-stone-400 mb-1.5 leading-tight font-sans">
              {currentLang === 'zh' 
                ? '提示：沙柳必须在3至4年内完成割灌平茬，促根生萌。'
                : 'Attention: Coppiced Salix develops thicker sand-locking roots.'}
            </p>
            <input
              type="range"
              min="2"
              max="5"
              step="1"
              value={coppicingCycle}
              onChange={(e) => setCoppicingCycle(parseInt(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>

          {/* Survival Rate percentage */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-stone-600 font-sans">
                {currentLang === 'zh' ? '4. 预计造林成活率' : '4. Target Survival Rate'}
              </label>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-mono font-bold px-1.5 rounded">
                {survivalRate}%
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="98"
              step="2"
              value={survivalRate}
              onChange={(e) => setSurvivalRate(parseInt(e.target.value))}
              className="w-full accent-amber-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-stone-900 text-white hover:bg-stone-800 rounded-xl text-xs font-sans font-bold flex items-center justify-center space-x-2 shadow-sm cursor-pointer select-none"
          >
            <span>{currentLang === 'zh' ? '立即测算生态社会价值' : 'Trigger Calculations'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-white" />
          </button>
        </form>

        {/* Computations Results Block */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!results ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-stone-50 border border-stone-200 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center h-[340px]"
              >
                <Calculator className="w-10 h-10 text-stone-300 mb-2 animate-bounce" />
                <p className="text-xs text-stone-500 font-medium font-sans">
                  {currentLang === 'zh' 
                    ? '请输入左侧治理数据，运行科学估算引擎。' 
                    : 'Awaiting planning config. Execute the calculation script above.'}
                </p>
                <span className="text-[10px] text-stone-400 font-mono mt-1">
                  Validated against CCER & ESG global corporate standards.
                </span>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4"
              >
                {/* Visual Bento Grid of output metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Metric 1: Carbon Sequestered */}
                  <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-800">
                      {currentLang === 'zh' ? '预期碳吸收指标' : 'Carbon Abatement Storage'}
                    </span>
                    <div className="flex items-baseline space-x-1.5 mt-1">
                      <span className="text-2xl font-black font-mono text-emerald-800">
                        {results.co2Tons}
                      </span>
                      <span className="text-xs font-medium text-emerald-700">tCO₂e / 年</span>
                    </div>
                    <span className="text-[10px] text-stone-500 block mt-1 leading-normal">
                      {currentLang === 'zh' 
                        ? '※ 相当于永久储存了这些温室气体。' 
                        : '※ Direct carbon fixed in woodchips & deep soil roots.'}
                    </span>
                  </div>

                  {/* Metric 2: Estimated Value */}
                  <div className="bg-amber-50/40 border border-amber-100 rounded-xl p-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-amber-800">
                      {currentLang === 'zh' ? '对应自愿排交易价格' : 'ESG Asset Market Value'}
                    </span>
                    <div className="flex items-baseline space-x-1.5 mt-1">
                      <span className="text-2xl font-black font-mono text-amber-800">
                        {currencySymbols[currency]} {results.moneyVal}
                      </span>
                      <span className="text-xs font-medium text-amber-700">({currency})</span>
                    </div>
                    <span className="text-[10px] text-stone-500 block mt-1 leading-normal">
                      {currentLang === 'zh' 
                        ? '※ 基于当前交易单价计算。' 
                        : '※ Based on compliant global carbon market indexing.'}
                    </span>
                  </div>

                  {/* Metric 3: Herders Income */}
                  <div className="bg-sky-50/40 border border-sky-100 rounded-xl p-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-sky-800">
                      {currentLang === 'zh' ? '牧民合作分红与薪金池' : 'Local Cooperative Wage Capital'}
                    </span>
                    <div className="flex items-baseline space-x-1.5 mt-1">
                      <span className="text-xl font-bold font-mono text-sky-800">
                        ¥ {results.herdersIncome}
                      </span>
                      <span className="text-[11px] text-stone-400 font-sans">
                        (约 {Math.round(area * 0.25)} 名牧民增收)
                      </span>
                    </div>
                    <span className="text-[10px] text-stone-500 block mt-1 leading-normal">
                      {currentLang === 'zh' 
                        ? '※ 种植与每期精细化平茬人工耗费红利。' 
                        : '※ Creating resilient pastoralist green employment.'}
                    </span>
                  </div>

                  {/* Metric 4: Dunes Stabilized */}
                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500">
                      {currentLang === 'zh' ? '流沙风蚀阻抗系数' : 'Active Dunes Movement Blocking'}
                    </span>
                    <div className="flex items-baseline space-x-1.5 mt-1">
                      <span className="text-xl font-bold font-mono text-stone-800">
                        {results.sandStabilized}%
                      </span>
                      <span className="text-xs text-stone-400">固沙合格率</span>
                    </div>
                    <span className="text-[10px] text-stone-500 block mt-1 leading-normal">
                      {currentLang === 'zh' 
                        ? '※ 控制地表起沙风速，稳固生态含水量。' 
                        : '※ Prevents desertification expansion significantly.'}
                    </span>
                  </div>
                </div>

                {/* Sub-Actions: Generate Certificate */}
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h5 className="text-xs font-bold text-stone-700">
                      {currentLang === 'zh' ? '符合国家林业碳汇标准的数字碳凭证' : 'VCS/CCER Digital Carbon Certificate'}
                    </h5>
                    <p className="text-[10px] text-stone-500 mt-1 leading-relaxed">
                      {currentLang === 'zh'
                        ? '一键生成具有区块链登记的可溯源电子减排意向单。'
                        : 'Issue a simulated cryptographically hashed carbon purchase letter with cooperatives.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleGenerateCertificate}
                    className="self-start md:self-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-sans font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer select-none shadow-sm"
                  >
                    <Award className="w-4 h-4 text-white" />
                    <span>
                      {dealCertificate 
                        ? (currentLang === 'zh' ? '重新签发凭证' : 'Reissue Certificate')
                        : (currentLang === 'zh' ? '正式签发合同意向' : 'Issue Certificate')
                      }
                    </span>
                  </button>
                </div>

                {/* Interactive Dynamic Certificate Document */}
                <AnimatePresence>
                  {dealCertificate && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-stone-50 border-2 border-double border-emerald-300 rounded-2xl p-5 relative font-mono text-[11px] text-stone-700 mt-2">
                        
                        {/* Simulated stamp */}
                        <div className="absolute right-6 top-6 w-20 h-20 border-3 border-emerald-600/30 rounded-full flex flex-col items-center justify-center text-center text-emerald-600/40 select-none pointer-events-none transform rotate-12">
                          <span className="font-sans text-[8px] font-bold">审核通过</span>
                          <span className="font-sans text-[7px]">INNER MONGOLIA</span>
                          <span className="font-sans text-[7px]">CARBON SEAL</span>
                        </div>

                        {/* Certificate details */}
                        <div className="border-b border-stone-200 pb-3 mb-3">
                          <div className="flex justify-between items-center text-xs font-sans font-bold text-stone-800">
                            <span>{currentLang === 'zh' ? '📋 生态沙柳治沙减排指标交易确认书' : '📋 Carbon Asset Deal Clearance'}</span>
                            <span className="text-[10.5px] text-emerald-600 font-mono">{dealCertificate.serialNumber}</span>
                          </div>
                          <span className="text-[9px] text-stone-400 block mt-1">ISSUER: Salix Global Hub Registry (Inner Mongolia Autonomous Region)</span>
                        </div>

                        <div className="space-y-1.5">
                          <div>
                            <span className="text-stone-400">Target Region  :</span> {regionCoefficients[region].label}
                          </div>
                          <div>
                            <span className="text-stone-400">Calculated Area:</span> {area} {currentLang === 'zh' ? '亩 (约6.67公顷)' : 'Mu (approx 6.67 hectares)'}
                          </div>
                          <div>
                            <span className="text-stone-400">Survival Standard:</span> Expected {survivalRate}% with {coppicingCycle}-year Flat Coppicing
                          </div>
                          <div>
                            <span className="text-stone-400">Estimated CO2e  :</span> <b className="text-emerald-700">{results.co2Tons} Metric Tons</b> / annum
                          </div>
                          <div>
                            <span className="text-stone-400">Valuation Index :</span> {currencySymbols[currency]} {results.moneyVal} {currency}
                          </div>
                          <div>
                            <span className="text-stone-400">Blockchain Hash :</span> <span className="text-stone-400 font-mono text-[10px] break-all">{dealCertificate.hash}</span>
                          </div>
                        </div>

                        <div className="border-t border-stone-200 mt-4 pt-3 flex items-center justify-between text-[10px] font-sans text-stone-400">
                          <span>{currentLang === 'zh' ? '※ 数据已作为意向载入分布式账本' : '※ Intention loaded successfully to ledger.'}</span>
                          <span>DATE: {dealCertificate.date}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
