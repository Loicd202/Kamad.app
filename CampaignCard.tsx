import React from 'react';
import { Link } from 'react-router-dom';
import { Campaign, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { ShieldCheck, Users } from 'lucide-react';

interface CampaignCardProps {
  campaign: Campaign;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign }) => {
  const percent = Math.min(100, Math.round((campaign.currentAmount / campaign.targetAmount) * 100));
  
  // Format currency
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('fr-CI', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <Link to={`/campaign/${campaign.id}`} className="group block h-full">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          <img 
            src={campaign.imageUrl} 
            alt={campaign.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${CATEGORY_COLORS[campaign.category]}`}>
            {campaign.category}
          </div>
          {campaign.category === Category.SOS && (
             <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1 shadow-sm">
                <ShieldCheck size={12} />
                Vérifié
             </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2 leading-tight">
            {campaign.title}
          </h3>
          
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <span className="truncate">Par {campaign.organizerName}</span>
          </div>

          <div className="mt-auto">
            {/* Progress */}
            <div className="flex justify-between text-sm font-semibold mb-1">
              <span className="text-primary">{formatMoney(campaign.currentAmount)}</span>
              <span className="text-gray-400">{percent}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 mb-2">
              <div 
                className="bg-primary h-2.5 rounded-full transition-all duration-1000" 
                style={{ width: `${percent}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-400">
               <span>Objectif: {formatMoney(campaign.targetAmount)}</span>
               <span className="flex items-center gap-1">
                 <Users size={12} /> {campaign.donors.length} dons
               </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};