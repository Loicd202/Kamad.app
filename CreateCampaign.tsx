
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/mockDb';
import { Category, Campaign } from '../types';
import { generateCampaignDescription } from '../services/geminiService';
import { Wand2, Upload, AlertCircle, Loader2, Globe, Lock, IdCard, Info, CheckCircle, Copy, Share2, ArrowRight } from 'lucide-react';
import { CATEGORY_DESCRIPTIONS, WITHDRAWAL_FEE_PERCENTAGE } from '../constants';
import { useAuth } from '../context/AuthContext';

export const CreateCampaign = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [successData, setSuccessData] = useState<Campaign | null>(null);
  const [copied, setCopied] = useState(false);
  
  const [formData, setFormData] = useState<{
    title: string;
    category: Category;
    targetAmount: string;
    description: string;
    organizerName: string;
    visibility: 'PUBLIC' | 'PRIVATE';
  }>({
    title: '',
    category: Category.SOS,
    targetAmount: '',
    description: '',
    organizerName: '',
    visibility: 'PUBLIC'
  });

  // Prefill organizer name if logged in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({ ...prev, organizerName: user.name }));
    }
  }, [user]);
  
  const [files, setFiles] = useState<File[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      // Fix: Cast Array.from(e.target.files) to File[] to avoid 'unknown' type inference on its elements.
      const newFiles = Array.from(e.target.files) as File[];
      setFiles([...files, ...newFiles]);
      
      // Create preview for first image found
      const img = newFiles.find(f => f.type.startsWith('image/'));
      if (img) {
        setImagePreview(URL.createObjectURL(img));
      }
    }
  };

  const handleMagicWrite = async () => {
    if (!formData.title || !formData.category) {
      alert("Veuillez remplir le titre et la catégorie d'abord.");
      return;
    }
    
    setAiLoading(true);
    // Use prompt description or ask user for key points
    const points = formData.description || "Besoin urgent d'aide financière.";
    const generatedText = await generateCampaignDescription(formData.title, formData.category, points);
    setFormData(prev => ({ ...prev, description: generatedText }));
    setAiLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.targetAmount || !formData.organizerName) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Validation renforcée pour SOS
    if (formData.category === Category.SOS && files.length === 0) {
      alert("Pour la catégorie SOS Urgence, vous devez IMPÉRATIVEMENT ajouter votre CNI et les preuves médicales.");
      return;
    }

    setLoading(true);

    // Simulate upload delay
    setTimeout(() => {
      const newCampaign = db.addCampaign({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        targetAmount: Number(formData.targetAmount),
        organizerName: formData.organizerName,
        organizerId: user?.id,
        imageUrl: imagePreview || 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1200&auto=format&fit=crop',
        proofDocuments: files.map(f => f.name),
        visibility: formData.visibility,
      });

      setLoading(false);
      setSuccessData(newCampaign);
    }, 1500);
  };

  const copyLink = () => {
    if (!successData) return;
    const link = `${window.location.origin}/#/campaign/${successData.id}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (successData) {
    const campaignUrl = `${window.location.origin}/#/campaign/${successData.id}`;
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl text-center">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-green-100 animate-fade-in-up">
           <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} />
           </div>
           <h1 className="text-3xl font-bold text-gray-900 mb-2">Cagnotte publiée !</h1>
           <p className="text-gray-500 mb-8">
             {successData.visibility === 'PUBLIC' 
               ? "Votre cagnotte est maintenant visible par tous sur KAMAD." 
               : "Votre cagnotte est prête. Elle n'est accessible que via votre lien de partage."}
           </p>

           <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8 text-left">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Lien de partage généré</label>
              <div className="flex gap-2">
                 <input 
                   readOnly 
                   value={campaignUrl} 
                   className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-mono text-gray-600 outline-none"
                 />
                 <button 
                   onClick={copyLink}
                   className={`px-4 rounded-xl font-bold flex items-center gap-2 transition-all ${copied ? 'bg-green-600 text-white' : 'bg-gray-900 text-white hover:bg-gray-800'}`}
                 >
                   {copied ? <CheckCircle size={18} /> : <Copy size={18} />}
                   {copied ? "Copié" : "Copier"}
                 </button>
              </div>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={() => navigate(`/campaign/${successData.id}`)}
                className="bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                Voir ma cagnotte <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => navigate('/')}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl transition-all"
              >
                Retour à l'accueil
              </button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Lancer une cagnotte</h1>
      <p className="text-gray-500 mb-8">Racontez votre histoire et mobilisez votre communauté.</p>

      {!user && (
        <div className="bg-blue-50 text-blue-800 p-4 rounded-xl mb-6 text-sm flex justify-between items-center">
            <span>Connectez-vous pour mieux gérer votre cagnotte.</span>
            <button onClick={() => navigate('/login')} className="bg-blue-600 text-white px-3 py-1.5 rounded-lg font-bold text-xs hover:bg-blue-700">Se connecter</button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6">
        
        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Catégorie</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {Object.values(Category).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFormData({ ...formData, category: cat })}
                className={`p-3 rounded-xl border text-sm font-medium transition-all text-left ${
                  formData.category === cat
                    ? 'border-primary bg-orange-50 text-primary ring-1 ring-primary'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-xs text-blue-600 mt-2 flex items-center gap-1">
            <AlertCircle size={12} /> {CATEGORY_DESCRIPTIONS[formData.category]}
          </p>
        </div>

        {/* SOS Warning */}
        {formData.category === Category.SOS && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3 animate-fade-in">
             <IdCard className="text-red-600 flex-shrink-0" size={24} />
             <div>
               <h4 className="text-sm font-bold text-red-900">Vérification d'identité requise</h4>
               <p className="text-sm text-red-700 mt-1">
                 Pour les cas d'urgence, vous devez impérativement joindre une <strong>copie de votre CNI (Carte Nationale d'Identité)</strong> ainsi que les certificats médicaux ou devis.
               </p>
             </div>
          </div>
        )}

        {/* Visibility Toggle */}
        <div>
           <label className="block text-sm font-semibold text-gray-700 mb-2">Visibilité de la cagnotte</label>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, visibility: 'PUBLIC' })}
                className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${
                  formData.visibility === 'PUBLIC'
                    ? 'border-primary bg-orange-50 text-primary ring-1 ring-primary'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <Globe size={20} />
                <div className="text-left">
                  <span className="block font-bold text-sm">Publique</span>
                  <span className="block text-xs opacity-70">Visible par tout le monde sur le site.</span>
                </div>
              </button>
              
              <button
                type="button"
                onClick={() => setFormData({ ...formData, visibility: 'PRIVATE' })}
                className={`p-4 rounded-xl border flex items-center gap-3 transition-all ${
                  formData.visibility === 'PRIVATE'
                    ? 'border-gray-800 bg-gray-50 text-gray-900 ring-1 ring-gray-800'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <Lock size={20} />
                <div className="text-left">
                  <span className="block font-bold text-sm">Privée</span>
                  <span className="block text-xs opacity-70">Accessible uniquement via le lien de partage.</span>
                </div>
              </button>
           </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Titre de la cagnotte</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Ex: Aide pour l'opération de..."
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Objectif (FCFA)</label>
          <input
            type="number"
            name="targetAmount"
            value={formData.targetAmount}
            onChange={handleChange}
            placeholder="Ex: 500000"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary outline-none"
          />
          {/* RAPPEL 5% */}
          <div className="mt-2 bg-blue-50 p-3 rounded-xl flex items-start gap-3 border border-blue-100">
             <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
             <div className="text-sm">
                <p className="font-semibold text-blue-900 mb-1">Important : Commission de 5%</p>
                <p className="text-blue-800/80 text-xs leading-relaxed">
                  Avant de fixer votre objectif, n'oubliez pas que KAMAD prélèvera 5% sur le montant total collecté pour couvrir les frais de fonctionnement et de vérification.
                </p>
                {formData.targetAmount && !isNaN(Number(formData.targetAmount)) && (
                   <div className="mt-2 bg-white/60 p-2 rounded-lg text-blue-900 text-xs">
                      Si vous collectez <strong>{Number(formData.targetAmount).toLocaleString()} FCFA</strong>, 
                      vous recevrez environ <strong>{(Number(formData.targetAmount) * (1 - WITHDRAWAL_FEE_PERCENTAGE)).toLocaleString()} FCFA</strong>.
                   </div>
                )}
             </div>
          </div>
        </div>

        {/* Description & AI */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-semibold text-gray-700">Votre histoire</label>
            <button
              type="button"
              onClick={handleMagicWrite}
              disabled={aiLoading}
              className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-md flex items-center gap-1 hover:bg-purple-200 transition-colors"
            >
              {aiLoading ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />}
              Assistant IA (Magic Write)
            </button>
          </div>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={6}
            placeholder="Expliquez pourquoi vous avez besoin d'aide. Soyez précis et transparent..."
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none text-sm leading-relaxed"
          />
        </div>

        {/* File Upload */}
        <div className={`border-2 border-dashed rounded-xl p-6 text-center hover:bg-gray-50 transition-colors ${formData.category === Category.SOS && files.length === 0 ? 'border-red-300 bg-red-50/50' : 'border-gray-200'}`}>
          <input
            type="file"
            id="file-upload"
            multiple
            onChange={handleFileChange}
            className="hidden"
            accept="image/*,.pdf"
          />
          <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
            {formData.category === Category.SOS ? (
               <IdCard className="text-red-500 mb-2" size={32} />
            ) : (
               <Upload className="text-gray-400 mb-2" size={32} />
            )}
            
            <span className={`font-medium ${formData.category === Category.SOS ? 'text-red-700' : 'text-gray-700'}`}>
              {formData.category === Category.SOS 
                 ? "Joindre CNI + Preuves Médicales (Obligatoire)" 
                 : "Ajouter une image de couverture or des preuves"}
            </span>
            <span className="text-xs text-gray-400 mt-1">JPG, PNG, PDF acceptés</span>
          </label>
          
          {files.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {files.map((f, idx) => (
                <span key={idx} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded flex items-center gap-1">
                  <Upload size={10} /> {f.name}
                </span>
              ))}
            </div>
          )}
          
          {imagePreview && (
            <div className="mt-4">
               <p className="text-xs text-left mb-1 text-gray-500">Aperçu couverture:</p>
               <img src={imagePreview} alt="Preview" className="h-32 rounded-lg object-cover mx-auto md:mx-0" />
            </div>
          )}
        </div>

        {/* Organizer */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Organisateur (Vous)</label>
          <input
            type="text"
            name="organizerName"
            value={formData.organizerName}
            onChange={handleChange}
            placeholder="Votre nom complet ou nom de l'association"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {loading ? (
             <>
               <Loader2 className="animate-spin" /> Publication en cours...
             </>
          ) : (
             "Créer la cagnotte"
          )}
        </button>
      </form>
    </div>
  );
};
