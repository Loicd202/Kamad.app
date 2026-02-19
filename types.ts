export enum Category {
  SOS = 'SOS Urgence',
  IMPACT = 'Impact & Avenir',
  LIFE = 'Vie & Partage'
}

export enum CampaignStatus {
  PENDING = 'PENDING', // Waiting for admin validation
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'USER' | 'ADMIN';
}

export interface Donor {
  id: string;
  name: string;
  amount: number;
  message?: string;
  date: string;
  anonymous: boolean;
}

export interface CampaignUpdate {
  id: string;
  date: string;
  title: string;
  content: string;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  category: Category;
  targetAmount: number;
  currentAmount: number;
  imageUrl: string;
  organizerName: string;
  organizerId?: string; // Link to user
  status: CampaignStatus;
  visibility: 'PUBLIC' | 'PRIVATE'; // New field
  createdAt: string;
  donors: Donor[];
  proofDocuments: string[]; // URLs/Names of uploaded proofs
  updates: CampaignUpdate[];
  withdrawalRequested?: boolean;
}

export interface PaymentDetails {
  amount: number; // The amount user wants to give
  fees: number;   // The 3.5% fee
  total: number;  // Total to charge
}