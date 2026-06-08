/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Trash2, Landmark, CheckSquare, FileText, Send, Sparkles, CheckCircle, Ship, CreditCard } from 'lucide-react';
import { Language, Currency, CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  currentLang: Language;
  currency: Currency;
}

type Incoterm = 'FOB_TIANJIN' | 'FOB_ERENHOT' | 'CIF_GLOBAL' | 'DOMESTIC_EXPRESS';
type PaymentMethod = 'TT' | 'LC' | 'SMART_CONTRACT';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  currentLang,
  currency
}) => {
  const [incoterm, setIncoterm] = useState<Incoterm>('DOMESTIC_EXPRESS');
  const [payment, setPayment] = useState<PaymentMethod>('TT');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [checkoutResult, setCheckoutResult] = useState<{
    contractId: string;
    logisticsHash: string;
    incotermDetails: string;
    estimatedDays: number;
  } | null>(null);

  const currencySymbols: Record<Currency, string> = {
    CNY: '¥',
    USD: '$',
    EUR: '€'
  };

  const incotermsList: { id: Incoterm; zh: string; en: string; cost: number; description: string }[] = [
    { 
      id: 'DOMESTIC_EXPRESS', 
      zh: '国内公路干线物流 (直达直签)', 
      en: 'Domestic Truck Freight (Direct)', 
      cost: 150, 
      description: '适合国内造林大户及电厂。从库布齐或鄂尔多斯直发。' 
    },
    { 
      id: 'FOB_ERENHOT', 
      zh: 'FOB 中蒙口岸 ᠡᠷᠢᠶᠡᠨ - 二连浩特铁路港', 
      en: 'FOB Erenhot Port (Trans-Mongolian Rail)', 
      cost: 450, 
      description: '中蒙铁路集装箱专线，最适合外蒙荒漠化绿化项目。' 
    },
    { 
      id: 'FOB_TIANJIN', 
      zh: 'FOB 天津新港 (海运集装箱)', 
      en: 'FOB Tianjin Port (Ocean Container)', 
      cost: 650, 
      description: '适用于欧盟或美洲，由陆路运送至天津港办理出口手续。' 
    },
    { 
      id: 'CIF_GLOBAL', 
      zh: 'CIF 目的地全球海空港 (含境外提单)', 
      en: 'CIF Global Destination Port', 
      cost: 1200, 
      description: '全包拼箱陆海联运，包含境外海洋清关手续。' 
    }
  ];

  // Calculate gross sums
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price[currency] * item.quantity), 0);
  const totalCarbonOffset = cartItems.reduce((acc, item) => acc + (item.product.carbonOffset * item.quantity), 0);
  
  const activeIncotermObj = incotermsList.find(i => i.id === incoterm);
  const logisticsBaseCost = activeIncotermObj ? activeIncotermObj.cost : 0;
  
  // Logistics cost in chosen currency (scaled)
  const currencyScaling: Record<Currency, number> = { CNY: 1, USD: 0.14, EUR: 0.13 };
  const shippingFee = subtotal > 0 ? Number((logisticsBaseCost * currencyScaling[currency]).toFixed(2)) : 0;
  
  const grandTotal = subtotal + shippingFee;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const hex = () => Math.floor((1 + Math.random()) * 0x1000000).toString(16).substring(1).toUpperCase();
      setCheckoutResult({
        contractId: `CON-SL-2026-${hex()}`,
        logisticsHash: `SHP-IM-${hex()}-${hex()}`,
        incotermDetails: activeIncotermObj ? (currentLang === 'zh' ? activeIncotermObj.zh : activeIncotermObj.en) : '',
        estimatedDays: incoterm === 'DOMESTIC_EXPRESS' ? 4 : (incoterm === 'FOB_ERENHOT' ? 8 : 18)
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const handleCloseSuccessModal = () => {
    setCheckoutResult(null);
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-stone-950/40 backdrop-blur-xs transition-opacity" 
      />

      <div className="absolute inset-y-0 right-0 max-w-lg w-full bg-white shadow-2xl border-l border-stone-200 flex flex-col h-full">
        
        {/* Header Drawer */}
        <div className="p-4 sm:p-5 border-b border-stone-100 bg-stone-50 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-emerald-700" />
            <h4 className="font-sans font-bold text-base text-stone-800">
              {currentLang === 'zh' ? '沙柳绿色贸易交易篮' : 'Salix Core Trade Cart'}
            </h4>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-stone-200 rounded-lg text-stone-400 hover:text-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Outer body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          
          {/* Cart items list */}
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20 bg-stone-50 rounded-2xl border border-stone-200/50">
              <ShoppingBag className="w-12 h-12 text-stone-300 mb-2 animate-bounce" />
              <p className="text-xs font-semibold text-stone-500">
                {currentLang === 'zh' ? '您的交易篮目前空空如也' : 'The trading basket is empty.'}
              </p>
              <span className="text-[10px] text-stone-400 font-mono mt-1">Select ecological materials below to lock in deals.</span>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-stone-50 p-2 rounded-lg border border-stone-100 text-xs">
                <span className="text-stone-500">
                  {currentLang === 'zh' ? `共核准 ${cartItems.length} 类沙柳物资` : `Selected ${cartItems.length} categories`}
                </span>
                <button 
                  onClick={onClearCart}
                  className="text-stone-400 hover:text-red-500 font-semibold transition-colors flex items-center space-x-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{currentLang === 'zh' ? '清空' : 'Clear All'}</span>
                </button>
              </div>

              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div 
                    key={item.product.id}
                    className="flex gap-3 bg-stone-50/50 border border-stone-200 p-2.5 rounded-xl text-xs relative"
                  >
                    <div className="w-12 h-12 bg-white rounded border border-stone-200/60 flex-shrink-0 flex items-center justify-center font-bold text-stone-700 text-[10px]">
                      {item.product.category.toUpperCase()}
                    </div>
                    
                    <div className="flex-1 min-w-0 pr-6">
                      <h5 className="font-sans font-bold text-stone-800 truncate leading-none mt-0.5">
                        {item.product.name[currentLang]}
                      </h5>
                      <span className="text-[10px] text-stone-400 block mt-1">
                        Co-op: {item.product.cooperative[currentLang]}
                      </span>
                      
                      {/* Price and qty calculation line */}
                      <div className="flex justify-between items-center mt-2 pt-1 border-t border-stone-100">
                        <span className="font-mono text-stone-600 font-semibold">
                          {currencySymbols[currency]}{item.product.price[currency]} x {item.quantity}
                        </span>
                        <span className="font-mono font-bold text-stone-900">
                          {currencySymbols[currency]}{(item.product.price[currency] * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Simple Inline item controllers */}
                    <div className="absolute right-2.5 top-2 flex flex-col items-center space-y-1">
                      <button 
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-0.5 text-stone-400 hover:text-red-500 rounded"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cartItems.length > 0 && (
            <>
              {/* International Logistics and Shipping Incoterms selection */}
              <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-3">
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-stone-400 flex items-center space-x-1">
                  <Ship className="w-3.5 h-3.5 text-stone-500" />
                  <span>{currentLang === 'zh' ? '国际海陆联运贸易术语 (Incoterms)' : 'Shipping Terms (Incoterms)'}</span>
                </span>
                
                <div className="space-y-1.5 pt-1.5">
                  {incotermsList.map((inc) => (
                    <label 
                      key={inc.id}
                      className={`flex items-start p-2.5 rounded-lg border text-xs font-sans cursor-pointer transition-all ${
                        incoterm === inc.id 
                          ? 'bg-white border-emerald-500 shadow-sm' 
                          : 'bg-white/40 border-stone-200 hover:bg-stone-100/50'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="incoterm" 
                        checked={incoterm === inc.id}
                        onChange={() => setIncoterm(inc.id)}
                        className="mr-2 mt-0.5 accent-emerald-600" 
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-baseline font-bold text-stone-800 leading-tight">
                          <span>{currentLang === 'en' ? inc.en : inc.zh}</span>
                          <span className="font-mono font-black text-stone-900 text-[11px]">
                            {currencySymbols[currency]}{(inc.cost * currencyScaling[currency]).toFixed(1)}
                          </span>
                        </div>
                        <p className="text-[10px] text-stone-400 mt-1 leading-normal">
                          {inc.description}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Settlement Payment Options */}
              <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-3">
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-stone-400 flex items-center space-x-1">
                  <CreditCard className="w-3.5 h-3.5 text-stone-500" />
                  <span>{currentLang === 'zh' ? '国际外汇贸易结算方式' : 'Forex Settlement channel'}</span>
                </span>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPayment('TT')}
                    className={`py-2 px-1 rounded-lg text-center border text-[11px] font-sans font-bold transition-all ${
                      payment === 'TT' 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    T/T 电汇
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayment('LC')}
                    className={`py-2 px-1 rounded-lg text-center border text-[11px] font-sans font-bold transition-all ${
                      payment === 'LC' 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    信用证 L/C
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayment('SMART_CONTRACT')}
                    className={`py-2 px-1 rounded-lg text-center border text-[11px] font-sans font-bold transition-all ${
                      payment === 'SMART_CONTRACT' 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    智能合约 (B/C)
                  </button>
                </div>
              </div>

              {/* Carbon bonus banner */}
              <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-start space-x-2 text-emerald-800">
                <Landmark className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5 animate-spin" />
                <div>
                  <h6 className="text-[11px] font-bold">
                    {currentLang === 'zh' ? '本单林业生态分红权益' : 'Total Ecological Carbon Storage'}
                  </h6>
                  <p className="text-[10px] text-emerald-700 mt-1">
                    {currentLang === 'zh'
                      ? `此笔交易将永久固炭并减少二氧化碳 ${totalCarbonOffset.toLocaleString()} kg（约 ${((totalCarbonOffset) / 1000).toFixed(1)} 吨）。`
                      : `Your trading decision sequesteres ${totalCarbonOffset.toLocaleString()} kg of CO₂e.`}
                  </p>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Drawer footer summing up */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-stone-100 bg-stone-50 space-y-4">
            
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-500 font-sans">
                <span>{currentLang === 'zh' ? '物资总货款 (Subtotal):' : 'Goods Subtotal'}</span>
                <span className="font-mono font-medium text-stone-700">
                  {currencySymbols[currency]}{subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-stone-500 font-sans">
                <span>{currentLang === 'zh' ? '口岸关税与运输货载 (Logistics):' : 'Inland / Sea Freight'}</span>
                <span className="font-mono font-medium text-stone-700">
                  {currencySymbols[currency]}{shippingFee.toLocaleString()}
                </span>
              </div>
              <div className="h-px bg-stone-200/60 my-2" />
              <div className="flex justify-between text-stone-900 font-sans font-bold">
                <span className="text-sm">{currentLang === 'zh' ? '总结算金额 (Grand Total):' : 'Forex Grand Total'}</span>
                <span className="font-mono text-base font-black text-stone-900">
                  {currencySymbols[currency]}{grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-sans font-bold flex items-center justify-center space-x-2 shadow-sm transition-colors cursor-pointer select-none"
            >
              <Send className="w-3.5 h-3.5 text-white animate-pulse" />
              <span>
                {isSubmitting
                  ? (currentLang === 'zh' ? '签署中蒙海关及银行单据...' : 'Drafting Contract Ledgers...')
                  : (currentLang === 'zh' ? '正式向合作社提交订单' : 'Process Cooperative Order')
                }
              </span>
            </button>

          </div>
        )}

      </div>

      {/* Checkout Success Certificate Overlay */}
      <AnimatePresence>
        {checkoutResult && (
          <div className="fixed inset-0 z-55 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-stone-200 rounded-2xl max-w-md w-full p-6 text-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-emerald-600" />
              
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                <CheckCircle className="w-7 h-7 text-emerald-600 animate-spin" />
              </div>

              <h4 className="font-sans font-bold text-base text-stone-800">
                {currentLang === 'zh' ? '合同协议草签成功' : 'Cooperative Deal Completed!'}
              </h4>
              <p className="text-xs text-stone-500 mt-1 font-sans">
                {currentLang === 'zh'
                  ? '订单已被内蒙古沙柳交易中枢成功受理，正在安排牧民合作社开辟平茬和打包输送通道。'
                  : 'Your forestry trade order has been certified by the Ordos & Erenhot Customs clearances.'}
              </p>

              {/* Trade Certificate Data card */}
              <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-left font-mono text-[10.5px] text-stone-700 my-4 space-y-1">
                <div>
                  <span className="text-stone-400 font-sans block text-[9.5px]">合同编号 / CONTRACT NUMBER</span>
                  <span className="font-bold font-mono text-stone-800">{checkoutResult.contractId}</span>
                </div>
                <div className="pt-2">
                  <span className="text-stone-400 font-sans block text-[9.5px]">国际海关通关哈希 / CUSTOMS HASH</span>
                  <span className="text-stone-600 text-[10px] break-all">{checkoutResult.logisticsHash}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200/40 mt-1.5">
                  <div>
                    <span className="text-stone-400 font-sans block text-[9.5px]">清关贸易术语 / INCOTERM</span>
                    <span className="font-bold text-stone-700 font-sans">{incoterm}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 font-sans block text-[9.5px]">预计送达口岸 / DURATION</span>
                    <span className="font-bold text-stone-700 font-sans">{checkoutResult.estimatedDays} {currentLang === 'zh' ? '工作日' : 'Workdays'}</span>
                  </div>
                </div>
              </div>

              {/* ESG bonus summary */}
              <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center space-x-2 text-left text-[11px] text-emerald-800 mb-4">
                <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>
                  {currentLang === 'zh'
                    ? `荣誉积分：此次平茬循环共创造约 ${Math.round(grandTotal * 0.15)} 元牧民分红！并增加流沙覆盖面。`
                    : `Socio-ecological Dividend: Generates pasture labor welfare from sand wood chips harvesting.`}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseSuccessModal}
                className="w-full py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-sans font-bold transition-all cursor-pointer select-none"
              >
                {currentLang === 'zh' ? '确认并返回主页' : 'Acknowledge Deal'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
