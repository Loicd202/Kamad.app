import { Category } from './types';

// Fees in percentage
export const DONOR_FEE_PERCENTAGE = 0.035; // 3.5%
export const WITHDRAWAL_FEE_PERCENTAGE = 0.05; // 5%

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.SOS]: 'bg-red-100 text-red-700 border-red-200',
  [Category.IMPACT]: 'bg-blue-100 text-blue-700 border-blue-200',
  [Category.LIFE]: 'bg-yellow-100 text-yellow-700 border-yellow-200',
};

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  [Category.SOS]: "Priorité aux cas médicaux et sinistres. Preuves obligatoires.",
  [Category.IMPACT]: "Financement d'associations et projets ambitieux.",
  [Category.LIFE]: "Événements privés, cadeaux, anniversaires.",
};