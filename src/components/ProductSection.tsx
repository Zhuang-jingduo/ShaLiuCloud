/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Info, SlidersHorizontal, ArrowUpDown, ChevronRight, X, ShieldAlert, Sparkles, Plus, Minus, Landmark, MapPin } from 'lucide-react';
import { Language, Currency, Product } from '../types';
import { PRODUCTS } from '../data/products';

interface ProductSectionProps {
  currentLang: Language;
  currency: Currency;
  onAddToCart: (product: Product, qty: number) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  currentLang,
  currency,
  onAddToCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('default');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productQty, setProductQty] = useState<number>(1);

  const currencySymbols: Record<Currency, string> = {
    CNY: '¥',
    USD: '$',
    EUR: '€'
  };

  const categories = [
    { id: 'all', zh: '全部治沙物资', en: 'All Materials', mn: 'ᠪᠦᠬᠦ ᠪᠠᠷᠠᠭ᠎ᠠ' },
    { id: 'sapling', zh: '固沙树苗与沙障', en: 'Saplings & Palisades', mn: 'ᠰᠠᠯᠢᠬᠤ ᠮᠣᠳᠣᠨ' },
    { id: 'biomass', zh: '平茬生物质燃料', en: 'Biomass Energy', mn: 'ᠪᠢᠣᠮᠠᠰ' },
    { id: 'carbon', zh: '自愿减排碳券', en: 'Carbon Offsets', mn: 'ᠲᠣᠨ ᠨᠢᠭᠡᠳᠦᠯ' },
    { id: 'craft', zh: '牧民非遗柳编', en: 'Wickerwork Crafts', mn: 'ᠰᠢᠷᠤᠢ ᠡᠪᠡᠰᠦ' },
  ];

  // Filtering products
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const nameText = product.name[currentLang] || '';
    const descText = product.description[currentLang] || '';
    const tagText = product.tags[currentLang]?.join(' ') || '';
    
    const matchesSearch =
      nameText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      descText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tagText.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Sorting products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'region') {
      const isUxinA = a.location[currentLang].includes('乌审') || a.location[currentLang].includes('Uxin');
      const isUxinB = b.location[currentLang].includes('乌审') || b.location[currentLang].includes('Uxin');
      if (isUxinA && !isUxinB) return -1;
      if (!isUxinA && isUxinB) return 1;
      return a.location[currentLang].localeCompare(b.location[currentLang]);
    }
    if (sortBy === 'price-asc') return a.price[currency] - b.price[currency];
    if (sortBy === 'price-desc') return b.price[currency] - a.price[currency];
    if (sortBy === 'carbon') return b.carbonOffset - a.carbonOffset;
    return 0; // default
  });

  // Render static styled mock illustrations in SVG according to category to keep layout extremely pristine
  const renderProductIllustration = (category: string) => {
    if (category === 'sapling') {
      return (
        <svg className="w-full h-32 text-emerald-600 opacity-80" viewBox="0 0 100 50">
          <rect width="100" height="50" fill="#F4F1EA" />
          <path d="M 50 45 L 50 15" stroke="#4F772D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 50 30 Q 35 20, 25 25" stroke="#588157" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 50 22 Q 65 12, 75 16" stroke="#588157" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="25" cy="25" r="2.5" fill="#A3B18A" />
          <circle cx="75" cy="16" r="2.5" fill="#A3B18A" />
          <path d="M 30 45 Q 50 42, 70 45" stroke="#E9D8A6" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Desert Sand pattern */}
          <circle cx="20" cy="40" r="1" fill="#E5C583" />
          <circle cx="85" cy="43" r="1.5" fill="#E5C583" />
        </svg>
      );
    }
    if (category === 'biomass') {
      return (
        <svg className="w-full h-32 text-amber-700 opacity-80" viewBox="0 0 100 50">
          <rect width="100" height="50" fill="#FCFAF2" />
          {/* Small biomass cylinders piled up */}
          <rect x="25" y="28" width="18" height="8" rx="2" fill="#B78A39" stroke="#E5C583" strokeWidth="0.5" transform="rotate(-10 25 28)" />
          <rect x="42" y="24" width="20" height="8" rx="2" fill="#D8A13D" stroke="#E5C583" strokeWidth="0.5" transform="rotate(5 42 24)" />
          <rect x="35" y="34" width="18" height="8" rx="2" fill="#996D1D" stroke="#E5C583" strokeWidth="0.5" />
          <rect x="58" y="32" width="20" height="8" rx="2" fill="#C49132" stroke="#E5C583" strokeWidth="0.5" transform="rotate(-5 58 32)" />
          {/* Flame icon to denote fuel */}
          <path d="M 75 15 Q 70 25, 75 35 Q 82 25, 75 15 Z" fill="#EE9B00" />
          <path d="M 75 22 Q 72 27, 75 33 Q 78 27, 75 22 Z" fill="#CA6702" />
        </svg>
      );
    }
    if (category === 'carbon') {
      return (
        <svg className="w-full h-32 text-sky-600 opacity-80" viewBox="0 0 100 50">
          <rect width="100" height="50" fill="#EDF6F9" />
          <path d="M 15 25 Q 35 15, 55 25 T 95 25" fill="none" stroke="#A8DADC" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 5 18 Q 28 8, 50 18 T 90 18" fill="none" stroke="#457B9D" strokeWidth="1.5" strokeDasharray="4 2" strokeLinecap="round" />
          <circle cx="50" cy="22" r="6" fill="#E63946" className="animate-ping opacity-25" />
          <circle cx="50" cy="22" r="4.5" fill="#A8DADC" />
          <text x="44" y="25" fill="#1D3557" fontSize="8" fontWeight="bold">CO₂</text>
          <path d="M 35 38 L 45 42 L 55 35" fill="none" stroke="#457B9D" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    }
    // Craft
    return (
      <svg className="w-full h-32 text-amber-900 opacity-80" viewBox="0 0 100 50">
        <rect width="100" height="50" fill="#F7F5F0" />
        {/* Weaved basket visualization */}
        <path d="M 30 18 L 70 18 L 65 42 L 35 42 Z" fill="#E6CCB2" stroke="#7F5539" strokeWidth="1.5" />
        <path d="M 30 18 Q 50 8, 70 18" fill="none" stroke="#7F5539" strokeWidth="1.5" />
        {/* Cross weave patterns lines inside basket */}
        <line x1="33" y1="23" x2="67" y2="23" stroke="#B08968" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="34" y1="29" x2="66" y2="29" stroke="#B08968" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="34" y1="36" x2="66" y2="36" stroke="#B08968" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="40" y1="18" x2="40" y2="42" stroke="#B08968" strokeWidth="1" />
        <line x1="50" y1="18" x2="50" y2="42" stroke="#B08968" strokeWidth="1" />
        <line x1="60" y1="18" x2="60" y2="42" stroke="#B08968" strokeWidth="1" />
      </svg>
    );
  };

  const openProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setProductQty(1);
  };

  const handleActionAddToCart = (product: Product, qty: number) => {
    onAddToCart(product, qty);
    setSelectedProduct(null); // Close modal
  };

  return (
    <div className="space-y-6">
      
      {/* Search and Filters Hub */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Quick Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-sans text-stone-700 placeholder-stone-400 focus:bg-white focus:outline-none focus:border-emerald-500 transition-all"
              placeholder={
                currentLang === 'zh'
                  ? '搜索防风沙树苗、平茬颗粒、碳汇额度、牧民柳编...'
                  : 'Search saplings, biomass pellets, carbon offset credits, widgets...'
              }
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-600 text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Sorter Selector */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1.5 text-xs text-stone-500 font-sans">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{currentLang === 'zh' ? '排序方案:' : 'Sort:'}</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 bg-[#FAFAF9] border border-[#E7E5E4] rounded-xl text-xs font-sans text-[#1C1917] focus:outline-none focus:border-[#88A085] focus:ring-1 focus:ring-[#88A085]"
            >
              <option value="default">{currentLang === 'zh' ? '默认推荐' : 'Featured'}</option>
              <option value="region">{currentLang === 'zh' ? '按地区分布' : 'By Region'}</option>
              <option value="price-asc">{currentLang === 'zh' ? '价格: 低到高' : 'Price: Low to High'}</option>
              <option value="price-desc">{currentLang === 'zh' ? '价格: 高到低' : 'Price: High to Low'}</option>
              <option value="carbon">{currentLang === 'zh' ? '生态贡献' : 'Max Carbon Offset'}</option>
            </select>
          </div>

        </div>

        {/* Categories Tab Bar */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pt-4 mt-4 border-t border-stone-200/50 scrollbar-none no-scrollbar">
          {categories.map((cat) => {
            const hasActiveValue = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-sans font-semibold border transition-all whitespace-nowrap cursor-pointer select-none ${
                  hasActiveValue
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                    : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <span>{currentLang === 'en' ? cat.en : cat.zh}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Region Spotlight Banner when sortBy is region */}
      <AnimatePresence>
        {sortBy === 'region' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-[#FAFAF9] border border-[#88A085]/30 rounded-2xl p-5 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="p-3 bg-[#88A085]/10 rounded-xl text-[#88A085] flex-shrink-0">
                <Landmark className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] bg-[#88A085] text-white font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    {currentLang === 'zh' ? '生态核心示范区' : 'Core Ecological Zone'}
                  </span>
                  <h4 className="font-sans font-bold text-sm sm:text-base text-[#1C1917]">
                    {currentLang === 'zh' ? '乌审旗（毛乌素沙地南缘）推广示范' : 'Uxin Banner (Maowusu Margins) Demonstration'}
                  </h4>
                </div>
                <p className="text-xs text-[#78716C] leading-relaxed font-sans font-medium">
                  {currentLang === 'zh' ? (
                    <>
                      乌审旗坐落于毛乌素沙地腹地，是内蒙古乃至全国荒漠化协同治理的标杆试点。当地牧民联合社独创沙柳<strong>“平茬复壮技术”</strong>（每隔3至4年进行适度平茬割灌，沙柳萌蘖能力不衰反增），开辟出<strong>“平茬原料-颗料加工-清洁电力-林业认证碳券”</strong>一站式深链循环经济模式。在这里，沙柳平茬不仅成功锁住了流沙活动，更为产业治沙、绿色共富提供了科学可持续的生态样板。
                    </>
                  ) : (
                    <>
                      Nested deep in the Maowusu desert margins, Uxin Banner stands as a cornerstone of global desertification control and ecological resilience. By standardizing the scientific <strong>"Salix Coppicing Method"</strong> (cutting stems every 3-4 years to stimulate healthier shoot and root sprawl), state planners and herdsmen cooperatives have pioneered a circular economy matching <strong>"Bio-pellets, Smart Co-op Networks, and Verified VCS Forestry Credits"</strong>, creating real green livelihood for local herdsmen.
                    </>
                  )}
                </p>
                <div className="flex items-center space-x-1.5 text-[10px] text-[#88A085] font-mono font-bold pt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{currentLang === 'zh' ? '地理区位: 毛乌素沙地腹地 • 乌审旗林草资源循环带' : 'Coordinates: Interior Maowusu Sandfield, Uxin Forest Eco-Resource Belt'}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Products Grid Output */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {sortedProducts.map((product, idx) => {
            const displayPrice = product.price[currency];
            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col hover:border-stone-300 hover:shadow-sm transition-all"
              >
                
                {/* SVG Decorative Illustration */}
                <div className="relative border-b border-stone-100">
                  {renderProductIllustration(product.category)}
                  
                  {/* Floating category badge */}
                  <span className="absolute top-2.5 left-2.5 text-[9px] bg-white/95 text-stone-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm border border-stone-200/50">
                    {product.category}
                  </span>

                  {/* Carbon Offset weight */}
                  {product.carbonOffset > 0 && (
                    <span className="absolute top-2.5 right-2.5 text-[9px] bg-emerald-500 text-white font-mono font-bold px-2 py-0.5 rounded-full shadow-sm">
                      {product.carbonOffset >= 1000 
                        ? `${(product.carbonOffset / 1000).toFixed(1)}t CO₂e` 
                        : `${product.carbonOffset}kg CO₂e`} {currentLang === 'zh' ? '碳封存' : 'Fixed'}
                    </span>
                  )}
                </div>

                {/* Info body */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Location and cooperative info */}
                    <div className="flex items-center space-x-1.5 text-[10px] text-stone-400 font-sans mb-1.5">
                      <MapPin className="w-3 h-3 text-stone-400" />
                      <span>{product.location[currentLang]}</span>
                      <span>•</span>
                      <span className="truncate max-w-[150px]">{product.cooperative[currentLang]}</span>
                    </div>

                    <h4 className="font-sans font-bold text-sm text-stone-800 tracking-tight line-clamp-1">
                      {product.name[currentLang]}
                    </h4>

                    {/* Tags list */}
                    <div className="flex flex-wrap gap-1 mt-1.5 mb-3.5">
                      {(product.tags[currentLang] || []).map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[9.5px] bg-stone-50 border border-stone-200/50 text-stone-500 px-1.5 py-0.5 rounded-md"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Snippet body */}
                    <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed mb-4">
                      {product.description[currentLang]}
                    </p>
                  </div>

                  <div className="border-t border-stone-100 pt-3.5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block font-mono">
                        {currentLang === 'zh' ? '交易结算单价' : 'Trading Price'}
                      </span>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-base font-black font-mono text-stone-900">
                          {currencySymbols[currency]}{displayPrice.toLocaleString()}
                        </span>
                        <span className="text-[10px] font-sans text-stone-400">
                          / {product.unit[currentLang]}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => openProductDetails(product)}
                        className="p-1 px-2.5 bg-stone-50 text-stone-600 hover:bg-stone-100 rounded-lg text-xs font-sans font-semibold flex items-center space-x-1 transition-colors cursor-pointer"
                      >
                        <span>{currentLang === 'zh' ? '详情' : 'Specs'}</span>
                      </button>
                      
                      <button
                        onClick={() => handleActionAddToCart(product, 1)}
                        className="p-1 px-2.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg text-xs font-sans font-bold flex items-center space-x-1 hover:scale-103 transition-all cursor-pointer select-none"
                      >
                        <Plus className="w-3 h-3 text-white" />
                        <span>{currentLang === 'zh' ? '选购' : 'Add'}</span>
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
          {sortedProducts.length === 0 && (
            <div className="col-span-full bg-stone-50 border border-stone-200 border-dashed rounded-2xl p-12 text-center text-stone-500">
              {currentLang === 'zh' ? '未找到符合条件的沙柳治理物资。' : 'No matching Salix materials found in inventory.'}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Specifications Dynamic Detail overlay/Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 bg-stone-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-xl w-full border border-stone-200 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Modal header */}
              <div className="p-4 border-b border-stone-100 flex items-center justify-between bg-stone-50">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold font-mono px-2 py-0.5 rounded uppercase">
                    {selectedProduct.category}
                  </span>
                  <span className="text-xs font-mono text-stone-500">Reg: MNG-SL-{selectedProduct.id.toUpperCase()}</span>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-1 hover:bg-stone-200 rounded-lg text-stone-400 hover:text-stone-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal body (Scrollable) */}
              <div className="p-5 overflow-y-auto space-y-4">
                
                {/* Visual Header */}
                <div className="flex flex-col sm:flex-row gap-4 items-start pb-4 border-b border-stone-100">
                  <div className="w-24 h-24 rounded-lg overflow-hidden border border-stone-100 flex-shrink-0 bg-stone-50">
                    {renderProductIllustration(selectedProduct.category)}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-emerald-700 font-sans tracking-wide block font-semibold">
                      📍 {selectedProduct.location[currentLang]} • {selectedProduct.cooperative[currentLang]}
                    </span>
                    <h5 className="text-base font-bold text-stone-800 font-sans mt-1 leading-tight">
                      {selectedProduct.name[currentLang]}
                    </h5>
                    <div className="flex items-baseline space-x-1.5 pt-1.5">
                      <span className="text-lg font-black font-mono text-stone-900">
                        {currencySymbols[currency]}{selectedProduct.price[currency]}
                      </span>
                      <span className="text-xs text-stone-400 font-sans">
                        / {selectedProduct.unit[currentLang]}
                      </span>
                      <span className="text-[10px] bg-stone-100 text-stone-500 font-sans px-1.5 py-0.5 rounded">
                        {currentLang === 'zh' ? `在库 ${selectedProduct.stock.toLocaleString()}` : `Stock: ${selectedProduct.stock}`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h6 className="text-[11px] uppercase tracking-wider font-mono text-stone-400 font-bold mb-1">
                    {currentLang === 'zh' ? '产品与生态概述' : 'Product & Ecological Summary'}
                  </h6>
                  <p className="text-xs text-stone-600 font-sans leading-relaxed">
                    {selectedProduct.description[currentLang]}
                  </p>
                </div>

                {/* Technical specs Table block */}
                <div>
                  <h6 className="text-[11px] uppercase tracking-wider font-mono text-stone-400 font-bold mb-2">
                    {currentLang === 'zh' ? '核心技术规格参数' : 'Core Technical Specifications'}
                  </h6>
                  <div className="bg-stone-50 rounded-xl border border-stone-200 overflow-hidden">
                    <table className="w-full text-left text-xs font-sans">
                      <tbody className="divide-y divide-stone-200">
                        {(selectedProduct.specifications[currentLang] || []).map((spec, sIdx) => (
                          <tr key={sIdx}>
                            <td className="px-3 py-2 bg-stone-100/50 text-stone-500 font-medium w-1/3 border-r border-stone-200">
                              {spec.key}
                            </td>
                            <td className="px-3 py-2 text-stone-700 font-mono font-semibold">
                              {spec.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Carbon standard badge */}
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-800 flex items-start space-x-2.5">
                  <Landmark className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h6 className="text-xs font-bold leading-none">
                      {currentLang === 'zh' ? '林业生态减排认证' : 'Ecological Carbon Verification'}
                    </h6>
                    <p className="text-[10.5px] text-emerald-700/80 mt-1 font-sans leading-relaxed">
                      {currentLang === 'zh'
                        ? `每一单位物资交易均承诺抵扣约 ${selectedProduct.carbonOffset} kg 二氧化碳。通过杭锦旗或阿拉善合作社联合认证，对平茬废弃物循环再利用。`
                        : `Each transaction locks and abates approx ${selectedProduct.carbonOffset} kg of CO2 equivalent emissions.`}
                    </p>
                  </div>
                </div>

              </div>

              {/* Modal footer / add controller */}
              <div className="p-4 border-t border-stone-100 bg-stone-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                
                {/* Quantity selector */}
                <div className="flex items-center space-x-3 bg-white border border-stone-200 rounded-xl p-1 shadow-sm self-start sm:self-auto">
                  <button
                    onClick={() => setProductQty(prev => Math.max(1, prev - 1))}
                    className="p-1 hover:bg-stone-100 rounded-lg text-stone-500 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-mono font-bold text-stone-800 w-8 text-center bg-transparent focus:outline-none">
                    {productQty}
                  </span>
                  <button
                    onClick={() => setProductQty(qty => Math.min(selectedProduct.stock, qty + 1))}
                    className="p-1 hover:bg-stone-100 rounded-lg text-stone-500 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* CTA Action button */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="px-4 py-2 text-stone-500 hover:text-stone-700 text-xs font-sans font-semibold cursor-pointer"
                  >
                    {currentLang === 'zh' ? '取消' : 'Cancel'}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => handleActionAddToCart(selectedProduct, productQty)}
                    className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-sans font-bold flex items-center space-x-2 transition-transform shadow-sm cursor-pointer select-none"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
                    <span>
                      {currentLang === 'zh' ? '确认并放入交易篮' : 'Confirm & Cart'}
                    </span>
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
