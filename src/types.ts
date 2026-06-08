/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'zh' | 'en' | 'mn';

export type Currency = 'CNY' | 'USD' | 'EUR';

export interface Product {
  id: string;
  name: Record<Language, string>;
  category: 'sapling' | 'biomass' | 'craft' | 'carbon';
  description: Record<Language, string>;
  price: Record<Currency, number>;
  unit: Record<Language, string>;
  location: Record<Language, string>;
  cooperative: Record<Language, string>;
  stock: number;
  carbonOffset: number; // kg of CO2 per unit
  image: string; // SVG mock-ups/beautiful CSS shape classes or elegant styling
  tags: Record<Language, string[]>;
  specifications: Record<Language, { key: string; value: string }[]>;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: Record<Language, string>;
  date: string;
}

export interface CarbonDeal {
  id: string;
  cooperative: string;
  area: number; // mu
  co2Offset: number; // tons
  value: number; // current currency value
  buyer: string;
  date: string;
}
