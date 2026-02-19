import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../services/mockDb';
import { Campaign, Category } from '../types';
import { CATEGORY_COLORS, WITHDRAWAL_FEE_PERCENTAGE } from '../constants';
import { DonationModal } from '../components/DonationModal';
import { Share2, AlertTriangle, CheckCircle, Clock, Calendar, MessageCircle, Heart, FileText, Lock } from 'lucide-react';

export const CampaignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState<Campaign | undefined>(undefined);
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'STORY' | 'UPDATES' | 'DONORS'>('STORY');

  useEffect(() => {
    if (id) {
      const found = db.getCampaignById(id);
      setCampaign(found);
      
      const unsubscribe = db.subscribe(() => {
        setCampaign(db.getCampaignById(id));
      });
      return () => unsubscribe();
    }
  }, [id]);

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 bg-gray-200 rounded-full mb-4"></div>
          <div className="h-4 w-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  const percent = Math.round((campaign.currentAmount / campaign.targetAmount) * 100);
  
  const handleDonate = (amount: number, name: string, message: string, anonymous: boolean) => {
    if (!id) return;
    db.addDonation(id, { amount, name, message, anonymous });
    setShowDonateModal(false);
    alert(`Merci ${name}! Votre don de ${amount} FCFA a été bien reçu.`);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  
  const handleRequestWithdrawal = () => {
    if(confirm(`Voulez-vous demander le retrait des fonds ?\nMontant collecté : ${campaign.currentAmount} FCFA\nCommission KAMAD (5%) : -${campaign.currentAmount * WITHDRAWAL_FEE_PERCENTAGE} FCFA\nNet à recevoir : ${campaign.currentAmount * (1 - WITHDRAWAL_FEE_PERCENTAGE)} FCFA`)) {
        db.requestWithdrawal(campaign.id);
        alert("Demande de retrait envoyée !");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header / Cover */}
      <div className="bg-white pb-8">
        <div className="container mx-auto max-w-6xl">
           <div className="relative h-[300px] md:h-[400px] w-full md:rounded-b-3xl overflow-hidden group">
              <img src={campaign.imageUrl} alt={campaign.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 text-white">
                 <div className="flex items-center gap-3 mb-4">
                   <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${CATEGORY_COLORS[campaign.category].replace('bg-', 'bg-white/20 text-white border-white/40 border ')}`}>
                     {campaign.category}
                   </span>
                   {campaign.visibility === 'PRIVATE' && (
                     <span className="flex items-center gap-1 text-xs font-bold bg-gray-900/80 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                        <Lock size={12} /> PRIVÉE
                     </span>
                   )}
                   <span className="flex items-center gap-1 text-xs font-medium bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
                      <Calendar size={12} /> Lancée le {new Date(campaign.createdAt).toLocaleDateString()}
                   </span>
                 </div>
                 <h1 className="text-3xl md:text-5xl font-bold shadow-sm mb-2">{campaign.title}</h1>
              </div>
           </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl -mt-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="lg:col-span-2">
            {/* Organizer Card (Mobile Only) */}
            <div className="lg:hidden bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl font-bold text-gray-500">
                  {campaign.organizerName.charAt(0)}
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Organisé par</p>
                  <p className="font-bold text-gray-900">{campaign.organizerName}</p>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="bg-white rounded-t-2xl border-b border-gray-100 flex overflow-x-auto no-scrollbar">
               <button 
                 onClick={() => setActiveTab('STORY')}
                 className={`px-6 py-4 font-bold text-sm border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'STORY' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
               >
                 <FileText size={18} /> Histoire
               </button>
               <button 
                 onClick={() => setActiveTab('UPDATES')}
                 className={`px-6 py-4 font-bold text-sm border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'UPDATES' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
               >
                 <MessageCircle size={18} /> Actualités <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs">{campaign.updates.length}</span>
               </button>
               <button 
                 onClick={() => setActiveTab('DONORS')}
                 className={`px-6 py-4 font-bold text-sm border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'DONORS' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
               >
                 <Heart size={18} /> Donateurs <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs">{campaign.donors.length}</span>
               </button>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-b-2xl p-6 md:p-8 shadow-sm border border-t-0 border-gray-100 min-h-[400px]">
              
              {/* STORY TAB */}
              {activeTab === 'STORY' && (
                <div className="animate-fade-in">
                   <div className="prose prose-orange max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
                     {campaign.description}
                   </div>

                   {/* Proofs Section for SOS */}
                   {campaign.category === Category.SOS && campaign.proofDocuments.length > 0 && (
                     <div className="mt-8 pt-8 border-t border-gray-100">
                        <h3 className="text-gray-900 font-bold flex items-center gap-2 mb-4">
                          <CheckCircle className="text-green-500" size={20} /> Documents justificatifs vérifiés
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {campaign.proofDocuments.map((doc, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                              <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-red-500">
                                <FileText size={20} />
                              </div>
                              <div className="overflow-hidden">
                                <p className="text-sm font-medium text-gray-900 truncate">{doc}</p>
                                <p className="text-xs text-green-600 font-semibold">Vérifié par Kamad</p>
                              </div>
                            </div>
                          ))}
                        </div>
                     </div>
                   )}
                </div>
              )}

              {/* UPDATES TAB */}
              {activeTab === 'UPDATES' && (
                 <div className="animate-fade-in space-y-8">
                    {campaign.updates.length === 0 ? (
                      <div className="text-center py-12 bg-gray-50 rounded-xl">
                        <MessageCircle className="mx-auto text-gray-300 mb-3" size={48} />
                        <p className="text-gray-500 font-medium">Aucune actualité publiée pour le moment.</p>
                      </div>
                    ) : (
                      campaign.updates.map((update) => (
                        <div key={update.id} className="relative pl-8 border-l-2 border-gray-100 pb-8 last:pb-0 last:border-0">
                           <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-white"></div>
                           <span className="text-xs font-bold text-gray-400 uppercase mb-1 block">
                             {new Date(update.date).toLocaleDateString(undefined, {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'})}
                           </span>
                           <h3 className="text-lg font-bold text-gray-900 mb-2">{update.title}</h3>
                           <p className="text-gray-600 leading-relaxed">{update.content}</p>
                        </div>
                      ))
                    )}
                 </div>
              )}

              {/* DONORS TAB */}
              {activeTab === 'DONORS' && (
                 <div className="animate-fade-in space-y-6">
                    {campaign.donors.length === 0 ? (
                      <div className="text-center py-12 bg-gray-50 rounded-xl">
                        <Heart className="mx-auto text-gray-300 mb-3" size={48} />
                        <p className="text-gray-500 font-medium">Soyez le premier à soutenir cette cause !</p>
                      </div>
                    ) : (
                      campaign.donors.map((donor) => (
                        <div key={donor.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary font-bold text-xl shadow-sm">
                            {donor.anonymous ? 'A' : donor.name.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <p className="font-bold text-gray-900">{donor.anonymous ? 'Donateur Anonyme' : donor.name}</p>
                              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">{donor.amount.toLocaleString()} FCFA</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-0.5">{new Date(donor.date).toLocaleDateString()}</p>
                            {donor.message && (
                              <p className="text-sm text-gray-600 mt-2 bg-white p-2 rounded-lg border border-gray-100 italic">"{donor.message}"</p>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                 </div>
              )}
            </div>
          </div>

          {/* Sidebar (Right Column) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
               
               {/* Donation Card */}
               <div className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100">
                  <div className="mb-6">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-4xl font-extrabold text-gray-900">{campaign.currentAmount.toLocaleString()} <span className="text-sm font-bold text-gray-500">FCFA</span></span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
                       <div className="bg-primary h-3 rounded-full transition-all duration-1000 relative" style={{ width: `${percent}%` }}>
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow"></div>
                       </div>
                    </div>
                    <div className="flex justify-between text-xs font-medium text-gray-500">
                      <span>{percent}% de l'objectif</span>
                      <span>Objectif: {campaign.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowDonateModal(true)}
                    className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all active:scale-95 text-lg mb-3 flex items-center justify-center gap-2"
                  >
                    <Heart size={20} className="fill-white" />
                    Faire un don
                  </button>

                  <button 
                    onClick={handleShare}
                    className="w-full bg-white border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Share2 size={18} />
                    {isCopied ? "Lien copié !" : "Partager"}
                  </button>
                  
                  <div className="mt-4 flex -space-x-2 overflow-hidden justify-center py-2">
                     {campaign.donors.slice(0, 5).map(d => (
                       <div key={d.id} className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
                         {d.anonymous ? 'A' : d.name.charAt(0)}
                       </div>
                     ))}
                     {campaign.donors.length > 5 && (
                       <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-100 flex items-center justify-center text-xs text-gray-500 font-medium">+{campaign.donors.length - 5}</div>
                     )}
                  </div>
                  {campaign.donors.length > 0 && <p className="text-center text-xs text-gray-400 mt-1">{campaign.donors.length} personnes ont participé</p>}

                  <div className="mt-6 flex items-start gap-3 text-xs text-gray-500 bg-gray-50 p-3 rounded-xl">
                     <AlertTriangle size={16} className="flex-shrink-0 mt-0.5 text-orange-500" />
                     <p>Paiement 100% sécurisé via Mobile Money. KAMAD garantit que les fonds pour les cas SOS sont versés directement aux prestataires.</p>
                  </div>
               </div>

               {/* Organizer Profile Sidebar */}
               <div className="hidden lg:block bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider">Organisateur</h4>
                  <div className="flex items-center gap-4 mb-4">
                     <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-2xl font-bold text-gray-600">
                        {campaign.organizerName.charAt(0)}
                     </div>
                     <div>
                        <p className="font-bold text-gray-900 text-lg">{campaign.organizerName}</p>
                        <p className="text-sm text-green-600 flex items-center gap-1"><CheckCircle size={12}/> Identité vérifiée</p>
                     </div>
                  </div>
                  <button className="w-full border border-gray-200 text-gray-600 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors">
                    Contacter l'organisateur
                  </button>
               </div>

               {/* Beneficiary Dashboard (Simulated) */}
               <div className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative">
                   <div className="absolute top-0 right-0 p-3 opacity-10"><Clock size={100} /></div>
                   <p className="text-xs font-bold text-slate-400 uppercase mb-2 relative z-10">Espace Bénéficiaire (Démo)</p>
                   <div className="mb-4 relative z-10">
                       <div className="flex justify-between text-sm mb-2 opacity-80">
                           <span>Disponible:</span>
                           <span>{(campaign.currentAmount * (1 - WITHDRAWAL_FEE_PERCENTAGE)).toLocaleString()} FCFA</span>
                       </div>
                       <div className="h-1 bg-slate-700 rounded-full w-full"></div>
                   </div>
                   <button 
                     onClick={handleRequestWithdrawal}
                     disabled={campaign.withdrawalRequested || campaign.currentAmount === 0}
                     className="w-full bg-primary hover:bg-orange-600 text-white py-2.5 rounded-lg text-sm font-bold disabled:opacity-50 disabled:bg-slate-700 transition-colors relative z-10"
                   >
                      {campaign.withdrawalRequested ? "Demande en cours..." : "Demander le retrait"}
                   </button>
               </div>
            </div>
          </div>
        </div>
      </div>

      {showDonateModal && (
        <DonationModal 
          campaignTitle={campaign.title}
          onClose={() => setShowDonateModal(false)}
          onDonate={handleDonate}
        />
      )}
    </div>
  );
};