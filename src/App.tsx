/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  MapPin, 
  Sprout, 
  Leaf, 
  Heart, 
  ArrowRight, 
  ShoppingBag, 
  CheckCircle, 
  Sparkles, 
  X, 
  HelpCircle,
  ShieldCheck,
  Landmark
} from 'lucide-react';

import { Language, Currency, CartItem, Product } from './types';
import { Header } from './components/Header';
import { LandingHero } from './components/LandingHero';
import { InnerMongoliaMap } from './components/InnerMongoliaMap';
import { CarbonCalculator } from './components/CarbonCalculator';
import { ProductSection } from './components/ProductSection';
import { CartDrawer } from './components/CartDrawer';
import { CultureHub } from './components/CultureHub';
import { LedgerTicker } from './components/LedgerTicker';
import { Footer } from './components/Footer';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('zh');
  const [currentCurrency, setCurrentCurrency] = useState<Currency>('CNY');
  
  // Cart management State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);

  // User simulated deals listed dynamically in LedgerTicker
  const [userDeals, setUserDeals] = useState<{
    cooperative: string;
    co2Offset: number;
    val: number;
    buyer: string;
    date: string;
  }[]>([]);

  // Ref to scroll to the products catalog
  const productsRef = useRef<HTMLDivElement>(null);

  const handleScrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Add item of given quantity to cart
  const handleAddToCart = (product: Product, qty: number) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + qty
        };
        return updated;
      }
      return [...prevCart, { product, quantity: qty }];
    });
    
    // Auto-open Cart Drawer to give excellent visual interactive confirmation
    setIsCartOpen(true);
  };

  const handleUpdateQty = (productId: string, qty: number) => {
    setCart((prevCart) => 
      prevCart.map((item) => 
        item.product.id === productId 
          ? { ...item, quantity: Math.max(1, qty) } 
          : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Callback when a simulated planting sandbox occurs
  const handleSandboxPlantSuccess = (tonsCarbon: number, desertName: string) => {
    // Generate a simulated transaction for the ticker
    const buyers: Record<Language, string> = {
      zh: '数字沙盒投资者',
      en: 'Sandbox Eco-Trader',
      mn: 'ᠰᠠᠨᠳᠤᠪᠣᠭᠰᠢ'
    };

    const newDeal = {
      cooperative: `内蒙古${desertName}牧民协作社`,
      co2Offset: tonsCarbon,
      val: Number((tonsCarbon * 78).toFixed(1)), // virtual value in CNY equivalent
      buyer: buyers[currentLang],
      date: 'Just now'
    };

    setUserDeals((prev) => [newDeal, ...prev]);
  };

  // Callback when calculator triggers certified agreement
  const handleAddSimulatedDeal = (deal: { area: number; co2Offset: number; val: number; cooperative: string }) => {
    const buyers: Record<Language, string> = {
      zh: '全球智碳绿色基金',
      en: 'Global Carbon Sovereign Fund',
      mn: 'ᠨᠢᠭᠡᠳᠦᠯ'
    };

    setUserDeals((prev) => [
      {
        cooperative: deal.cooperative,
        co2Offset: deal.co2Offset,
        val: deal.val,
        buyer: buyers[currentLang],
        date: 'Just now'
      },
      ...prev
    ]);
  };

  const totalCartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-stone-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-950">
      
      {/* Top Ledger Ticker announcement */}
      <div className="bg-emerald-950 text-emerald-100 px-4 py-2 text-[11px] font-medium tracking-tight text-center relative border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-4">
          <span>🌿 {currentLang === 'zh' ? '内蒙古沙柳平茬技术获国际核证碳标准评估通过' : 'Inner Mongolia Salix management VCS protocol fully verified'}</span>
          <span className="hidden sm:inline opacity-30">|</span>
          <span className="underline font-sans cursor-pointer hover:text-white" onClick={() => setIsHelpOpen(true)}>
            {currentLang === 'zh' ? '了解“割而不死”的绿色奇迹 ➔' : 'Learn the coppicing ecosystem miracle ➔'}
          </span>
        </div>
      </div>

      {/* Main Responsive Header */}
      <Header
        currentLang={currentLang}
        onLangChange={setCurrentLang}
        currentCurrency={currentCurrency}
        onCurrencyChange={setCurrentCurrency}
        cartCount={totalCartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onHelpClick={() => setIsHelpOpen(true)}
      />

      {/* Main Content Pane */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 sm:px-6 md:px-8 space-y-8 w-full">
        
        {/* Real-time Ticker ledger */}
        <LedgerTicker 
          currentLang={currentLang} 
          extraDeals={userDeals} 
        />

        {/* Hero Banner Section */}
        <LandingHero 
          currentLang={currentLang} 
          onExploreClick={handleScrollToProducts} 
        />

        {/* Interactive Sandbox Greening Map Section */}
        <InnerMongoliaMap
          currentLang={currentLang}
          currency={currentCurrency}
          onPlantSuccess={handleSandboxPlantSuccess}
        />

        {/* Carbon Credit Estimation Center */}
        <CarbonCalculator
          currentLang={currentLang}
          currency={currentCurrency}
          onAddSimulatedDeal={handleAddSimulatedDeal}
        />

        {/* Trading Catalog Catalog Section */}
        <div ref={productsRef} className="pt-4 scroll-mt-20">
          <div className="mb-4">
            <h3 className="font-sans font-black text-xl text-stone-900 flex items-center space-x-2">
              <span>🛒</span>
              <span>{currentLang === 'zh' ? '沙柳绿色物资质材交易市场' : 'Salix Green Assets Catalog'}</span>
            </h3>
            <p className="text-xs text-stone-500 font-sans mt-0.5">
              {currentLang === 'zh' 
                ? '自主选配治沙树苗、平茬颗粒以及碳汇额度，支持以FOB、CIF通关结算出口到全球。' 
                : 'Direct procure compliant desert-fixing saplings, bio-pellets and carbon credits.'}
            </p>
          </div>
          
          <ProductSection
            currentLang={currentLang}
            currency={currentCurrency}
            onAddToCart={handleAddToCart}
          />
        </div>

        {/* Deeply informative circular agriculture culture block */}
        <CultureHub currentLang={currentLang} />

      </main>

      {/* Main Global Footer */}
      <Footer currentLang={currentLang} />

      {/* Hidden Side Cart and Checkout drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        currentLang={currentLang}
        currency={currentCurrency}
      />

      {/* Guide / Help Dialog Modal */}
      <AnimatePresence>
        {isHelpOpen && (
          <div className="fixed inset-0 bg-stone-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-55">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-lg w-full border border-stone-200 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
            >
              <div className="p-4 border-b border-stone-100 flex items-center justify-between bg-stone-50">
                <span className="font-sans font-bold text-xs text-stone-700 flex items-center space-x-1.5">
                  <Sprout className="w-4 h-4 text-emerald-600" />
                  <span>{currentLang === 'zh' ? '内蒙古沙柳交易引导手册' : 'Salix Platform Onboarding Guide'}</span>
                </span>
                <button
                  onClick={() => setIsHelpOpen(false)}
                  className="p-1 hover:bg-stone-200 rounded-lg text-stone-400 hover:text-stone-700 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto space-y-4 text-xs font-sans text-stone-600 leading-relaxed">
                <div className="space-y-1.5">
                  <h5 className="font-bold text-stone-800">{currentLang === 'zh' ? '⭐ 整体设计理念与内蒙古契合点' : '⭐ Strategic Alignments with Inner Mongolia'}</h5>
                  <p>
                    {currentLang === 'zh' 
                      ? '本交易平台是专为推广内蒙古沙柳治沙、林业经济（鄂尔多斯、库布齐、阿拉善及浑善达克）设计的国际化电子商务框架。我们融合荒漠治理、平茬（Coppicing）再生物理机制与国家VCS自愿碳中和标准，给买家展现立体的生态链条。'
                      : 'This platform maps and markets the extreme weather resilience of Inner Mongolia forests (Ordos, Alxa, Hunshandake) with real environmental carbon verification registries.'}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h5 className="font-bold text-stone-800">{currentLang === 'zh' ? '📋 模块实机操作建议' : '📋 Tips for Interacting with the Hub'}</h5>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      <b>{currentLang === 'zh' ? '治沙分布沙盒' : 'Greening Sandbox'}:</b> {currentLang === 'zh' ? '上方的分布模型中，选择沙区（如毛乌素），并输入虚拟种植参数。在右边执行后，主区地图将渐变为翡翠色，代表荒漠复原植被提高，更会在即时账本中产生广播！' : 'Clipping to specific desert sectors and deploying virtual saplings visually fades the sandy dune vectors into vivid eco-greens, triggering transaction tickers instantly.'}
                    </li>
                    <li>
                      <b>{currentLang === 'zh' ? '碳信通估算中枢' : 'Carbon Credit Indexer'}:</b> {currentLang === 'zh' ? '规划您想承包种植的亩数与成活率，系统将精确测算碳汇储量、对应资产价值，并可签发具有真实印章与区块链溯源哈希的电子意向证书。' : 'Set realistic survival coefficients and coppice frequencies. The tool prints a certificate with unique cryptographic hash values and community financial indexes.'}
                    </li>
                    <li>
                      <b>{currentLang === 'zh' ? '结算与国际联运' : 'International Delivery'}:</b> {currentLang === 'zh' ? '结算窗口提供了从内蒙古最大铁路陆路口岸二连浩特港出发，运抵天津直至全球，支持FOB与CIF，配合T/T、L/C，彰显国际化出口范式。' : 'Checkout pathways simulate logistics clearing via Erenhot Land Rail, leading outward to global ports through Incoterms standard integrations.'}
                    </li>
                  </ul>
                </div>

                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-800 flex items-start space-x-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-bold leading-tight">
                      {currentLang === 'zh' ? '生态与扶贫双核动力' : 'Cooperative Alliance and Fair Trade'}
                    </h6>
                    <p className="text-[10.5px] text-emerald-700 mt-1">
                      {currentLang === 'zh'
                        ? '所有的购买行为、合同发起及平茬颗粒流转，都被视作真正连接内蒙古贫困县及绿化合作社劳力分红的直接动力，以此捍卫当地沙漠防风大障。'
                        : 'Every cooperative unit bought ensures real funds are redirected to local herdsmen maintaining the shelterbelts.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-stone-50 border-t border-stone-100 text-right">
                <button
                  type="button"
                  onClick={() => setIsHelpOpen(false)}
                  className="px-5 py-1.5 bg-stone-950 text-white rounded-xl text-xs font-sans font-bold hover:bg-stone-800 transition"
                >
                  {currentLang === 'zh' ? '开始探索' : 'Get Started'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
