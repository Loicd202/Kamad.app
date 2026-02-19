import React, { useState, useEffect } from 'react';
import { db } from '../services/mockDb';
import { Campaign, CampaignStatus, Category } from '../types';
import { Check, X, FileText } from 'lucide-react';

export const AdminDashboard = () => {
  const [pendingCampaigns, setPendingCampaigns] = useState<Campaign[]>([]);

  const loadData = () => {
    setPendingCampaigns(db.getCampaigns(CampaignStatus.PENDING));
  };

  useEffect(() => {
    loadData();
    const unsubscribe = db.subscribe(loadData);
    return () => unsubscribe();
  }, []);

  const handleAction = (id: string, status: CampaignStatus) => {
    db.updateStatus(id, status);
    loadData();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Tableau de bord Admin - Validation</h1>
      
      {pendingCampaigns.length === 0 ? (
        <div className="bg-white p-8 rounded-xl text-center text-gray-500 shadow-sm">
          Aucune campagne en attente de validation.
        </div>
      ) : (
        <div className="space-y-4">
          {pendingCampaigns.map(campaign => (
            <div key={campaign.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-6">
              <img src={campaign.imageUrl} alt="" className="w-full md:w-48 h-32 object-cover rounded-lg bg-gray-100" />
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="font-bold text-lg">{campaign.title}</h3>
                   <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-bold">En attente</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Catégorie: <span className="font-semibold">{campaign.category}</span></p>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>
                
                {campaign.proofDocuments.length > 0 ? (
                   <div className="flex gap-2 mb-4">
                     {campaign.proofDocuments.map((doc, i) => (
                       <span key={i} className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded border">
                         <FileText size={12} /> {doc}
                       </span>
                     ))}
                   </div>
                ) : (
                    <p className="text-xs text-red-500 mb-4 italic">Aucun document joint (Vérifier si SOS)</p>
                )}

                <div className="flex gap-3">
                  <button 
                    onClick={() => handleAction(campaign.id, CampaignStatus.ACTIVE)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-green-700"
                  >
                    <Check size={16} /> Valider
                  </button>
                  <button 
                    onClick={() => handleAction(campaign.id, CampaignStatus.REJECTED)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-red-700"
                  >
                    <X size={16} /> Rejeter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};