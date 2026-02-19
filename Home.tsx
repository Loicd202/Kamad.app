import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CampaignCard } from '../components/CampaignCard';
import { db } from '../services/mockDb';
import { Campaign, CampaignStatus, Category } from '../types';
import { CATEGORY_DESCRIPTIONS } from '../constants';
import { Heart, ShieldCheck, Zap, TrendingUp, Users, CheckCircle, Smartphone, ArrowDown, Coins, Shield, PieChart, Pencil, Share2, Wallet, Smile, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const Home = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>('ALL');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    // Subscribe to DB changes
    const loadData = () => {
      // Fetch only ACTIVE campaigns, then filter for PUBLIC visibility
      const allActive = db.getCampaigns(CampaignStatus.ACTIVE)
        .filter(c => c.visibility === 'PUBLIC');
      setCampaigns(allActive);
    };
    
    loadData();
    const unsubscribe = db.subscribe(loadData);
    return () => unsubscribe();
  }, []);

  const filteredCampaigns = selectedCategory === 'ALL' 
    ? campaigns 
    : campaigns.filter(c => c.category === selectedCategory);

  const stats = [
    { label: "Fonds collectés", value: "1.2 Mds", suffix: "FCFA" },
    { label: "Donateurs", value: "15,000", suffix: "+" },
    { label: "Projets financés", value: "850", suffix: "" },
  ];

  const faqs = [
    {
      question: "Comment retirer l'argent collecté ?",
      answer: "Les retraits sont simples et rapides. Une fois votre identité vérifiée, vous pouvez demander un virement directement vers votre compte Mobile Money (Orange, MTN, Wave, Moov) ou par virement bancaire. Les fonds sont généralement disponibles sous 24h ouvrées."
    },
    {
      question: "La plateforme est-elle sécurisée ?",
      answer: "Absolument. Nous utilisons le chiffrement SSL pour toutes les données. Les paiements sont gérés par CinetPay, un agrégateur agréé et sécurisé. De plus, pour les cagnottes 'SOS', nous effectuons des vérifications manuelles strictes des pièces justificatives."
    },
    {
      question: "Quels sont les frais exacts ?",
      answer: "C'est très transparent : 3.5% sont ajoutés au moment du don (frais techniques opérateurs). Ensuite, KAMAD prélève une commission de 5% sur le total collecté lors du retrait pour financer le fonctionnement de la plateforme et la vérification des dossiers."
    },
    {
      question: "Puis-je créer une cagnotte si je n'ai pas de compte bancaire ?",
      answer: "Oui ! KAMAD est pensé pour l'Afrique. Un simple numéro de téléphone valide et une pièce d'identité suffisent pour créer une cagnotte et recevoir les fonds via Mobile Money."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white pt-20 pb-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="container mx-auto max-w-6xl relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 text-orange-300 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Plateforme N°1 en Afrique de l'Ouest
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Transformez des vies, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-400">un don à la fois.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 font-light leading-relaxed max-w-lg mx-auto md:mx-0">
              KAMAD sécurise et simplifie la solidarité. Créez une cagnotte en 2 minutes pour des causes médicales, sociales ou personnelles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
               <Link to="/create" className="bg-primary hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-orange-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                 <Zap size={20} />
                 Lancer une cagnotte
               </Link>
               <a href="#discover" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all backdrop-blur-sm">
                 Découvrir les projets
               </a>
            </div>
          </div>
          
          <div className="flex-1 relative hidden md:block">
             <div className="relative z-10 bg-white p-4 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="https://images.unsplash.com/photo-1529390003868-6c640a9376c7?q=80&w=600&auto=format&fit=crop" alt="Jeunes africains souriants" className="rounded-xl w-full object-cover h-64" />
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-gray-800">Aide Orphelinat Espoir</span>
                    <span className="text-primary font-bold">85%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div className="bg-primary h-2.5 rounded-full w-[85%]"></div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Users size={14}/> 124 donateurs</span>
                    <span className="text-green-600 font-semibold flex items-center gap-1"><CheckCircle size={14}/> Vérifié</span>
                  </div>
                </div>
             </div>
             {/* Decorative Elements */}
             <div className="absolute -bottom-6 -left-6 bg-secondary text-white p-6 rounded-2xl shadow-xl z-20 max-w-[200px]">
                <p className="font-bold text-2xl mb-1">100%</p>
                <p className="text-sm opacity-90">Des fonds reversés aux bénéficiaires vérifiés.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100 relative z-20 -mt-8 mx-4 md:mx-auto max-w-5xl rounded-2xl shadow-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center pt-4 md:pt-0">
               <p className="text-3xl font-extrabold text-gray-900 mb-1">
                 {stat.value} <span className="text-primary text-xl">{stat.suffix}</span>
               </p>
               <p className="text-gray-500 font-medium uppercase tracking-wide text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories & List */}
      <section id="discover" className="container mx-auto px-4 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Découvrez les projets</h2>
            <p className="text-gray-500">Soutenez des causes qui vous tiennent à cœur.</p>
          </div>
          
          <div className="flex bg-gray-100 p-1.5 rounded-xl overflow-x-auto no-scrollbar w-full md:w-auto">
            <button
               onClick={() => setSelectedCategory('ALL')}
               className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                 selectedCategory === 'ALL' 
                 ? 'bg-white text-gray-900 shadow-sm' 
                 : 'text-gray-500 hover:text-gray-700'
               }`}
            >
              Tous
            </button>
            {Object.values(Category).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  selectedCategory === cat 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        {/* Helper Alert */}
        {selectedCategory !== 'ALL' && (
           <div className={`mb-8 p-4 rounded-xl border-l-4 ${CATEGORY_DESCRIPTIONS[selectedCategory].includes('SOS') ? 'bg-red-50 border-red-500 text-red-800' : 'bg-blue-50 border-blue-500 text-blue-800'}`}>
              <p className="text-sm font-medium flex items-center gap-2">
                <ShieldCheck size={18} />
                {CATEGORY_DESCRIPTIONS[selectedCategory]}
              </p>
           </div>
        )}

        {filteredCampaigns.length === 0 ? (
           <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500">Aucune campagne publique trouvée dans cette catégorie.</p>
              <Link to="/create" className="text-primary font-bold mt-2 inline-block">Lancez la vôtre !</Link>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCampaigns.map(campaign => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <Link to="/create" className="inline-flex items-center gap-2 text-primary font-bold hover:underline text-lg">
            Voir toutes les cagnottes <TrendingUp size={18}/>
          </Link>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 mt-20 bg-white border-t border-gray-50">
        <div className="container mx-auto px-4">
           <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Simple & Rapide</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">Comment ça marche ?</h2>
              <p className="text-gray-500 text-lg">Votre générosité n'a plus de barrières. Nous avons simplifié le processus pour que chacun puisse aider ou être aidé en quelques clics.</p>
           </div>

           <div className="grid md:grid-cols-4 gap-8 relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-100 -z-10"></div>

              {/* Step 1 */}
              <div className="relative flex flex-col items-center text-center group">
                 <div className="w-24 h-24 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:border-primary/20 transition-colors shadow-sm">
                    <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
                      <Pencil size={32} />
                    </div>
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-2">1. Créez votre cagnotte</h3>
                 <p className="text-gray-500 text-sm leading-relaxed px-4">
                   En 2 minutes chrono. Décrivez votre projet, fixez un montant, et ajoutez une photo. Pour les urgences, la validation est prioritaire.
                 </p>
              </div>

              {/* Step 2 */}
              <div className="relative flex flex-col items-center text-center group">
                 <div className="w-24 h-24 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:border-primary/20 transition-colors shadow-sm">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                      <Share2 size={32} />
                    </div>
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-2">2. Mobilisez vos proches</h3>
                 <p className="text-gray-500 text-sm leading-relaxed px-4">
                   Partagez le lien unique de votre cagnotte sur WhatsApp, Facebook et Twitter. Votre communauté est votre première force.
                 </p>
              </div>

              {/* Step 3 */}
              <div className="relative flex flex-col items-center text-center group">
                 <div className="w-24 h-24 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:border-primary/20 transition-colors shadow-sm">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                      <Wallet size={32} />
                    </div>
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-2">3. Recevez des dons</h3>
                 <p className="text-gray-500 text-sm leading-relaxed px-4">
                   Acceptez les paiements Mobile Money (Orange, MTN, Wave) de partout dans le monde. C'est sécurisé et instantané.
                 </p>
              </div>

              {/* Step 4 */}
              <div className="relative flex flex-col items-center text-center group">
                 <div className="w-24 h-24 bg-white border-4 border-gray-50 rounded-full flex items-center justify-center mb-6 group-hover:border-primary/20 transition-colors shadow-sm">
                    <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                      <Smile size={32} />
                    </div>
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-2">4. Retirez les fonds</h3>
                 <p className="text-gray-500 text-sm leading-relaxed px-4">
                   Pas besoin d'attendre la fin de la collecte. Demandez un virement vers votre compte mobile quand vous en avez besoin.
                 </p>
              </div>
           </div>

           <div className="text-center mt-12">
              <Link to="/create" className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg transition-all inline-flex items-center gap-2">
                 C'est parti, je me lance !
              </Link>
           </div>
        </div>
      </section>

      {/* Why Choose Us / ABOUT ANCHOR */}
      <section id="about" className="bg-slate-50 py-20 mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-20">
             <div className="lg:w-1/2">
                <span className="text-primary font-bold tracking-wider uppercase text-sm">À Propos de Nous</span>
                <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-6">Notre Mission : Digitaliser la Solidarité Africaine</h2>
                <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                  <p>
                    KAMAD est née d'un constat simple à Abidjan : <strong>la générosité est ancrée dans notre ADN</strong>, mais les outils pour l'exprimer manquaient de transparence et de sécurité.
                  </p>
                  <p>
                    Trop souvent, les appels aux dons se perdent dans des chaînes de messages informelles, sans garantie que l'argent arrive à destination. Nous avons créé KAMAD pour changer cela.
                  </p>
                  <p>
                    Nous sommes une équipe de jeunes passionnés, déterminés à offrir à chaque Ivoirien et Africain une plateforme technologique fiable pour financer ses rêves, ou surmonter les épreuves de la vie.
                  </p>
                </div>
                <div className="mt-8 flex gap-4">
                   <div className="flex flex-col">
                      <span className="text-3xl font-bold text-gray-900">100%</span>
                      <span className="text-sm text-gray-500">Made in Côte d'Ivoire</span>
                   </div>
                   <div className="w-px bg-gray-300 h-12"></div>
                   <div className="flex flex-col">
                      <span className="text-3xl font-bold text-gray-900">24/7</span>
                      <span className="text-sm text-gray-500">Support Local</span>
                   </div>
                </div>
             </div>
             <div className="lg:w-1/2 relative">
                <div className="absolute inset-0 bg-primary/10 rounded-3xl transform rotate-3"></div>
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" 
                  alt="Équipe Kamad diverse" 
                  className="relative rounded-3xl shadow-xl w-full object-cover h-[400px]"
                />
             </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl font-bold text-gray-900">Nos Piliers de Confiance</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                 <ShieldCheck size={32} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3">Sécurité Garantie</h3>
               <p className="text-gray-500 leading-relaxed">
                 Chaque dossier SOS est vérifié manuellement (documents médicaux, devis). Vos dons vont là où il faut, sans intermédiaires douteux.
               </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6">
                 <Smartphone size={32} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3">100% Mobile Money</h3>
               <p className="text-gray-500 leading-relaxed">
                 Nous savons que tout le monde n'a pas de carte Visa. C'est pourquoi nous intégrons nativement Orange Money, MTN, Moov et Wave.
               </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                 <Zap size={32} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-3">Retraits Rapides</h3>
               <p className="text-gray-500 leading-relaxed">
                 L'urgence n'attend pas. Les bénéficiaires peuvent initier le retrait des fonds validés en moins de 24h.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section / HELP ANCHOR */}
      <section id="help" className="py-20 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Transparence</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">Où va votre argent ?</h2>
              <p className="text-gray-500 text-lg">Chez KAMAD, nous croyons que la confiance se bâtit sur la clarté absolue. Voici notre modèle économique détaillé.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              {/* Visual representation */}
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-xl mb-8 text-center flex items-center justify-center gap-2">
                      <PieChart size={24} className="text-primary" />
                      Répartition d'un don
                  </h3>
                  
                  <div className="space-y-6">
                      <div className="flex items-center gap-4">
                      <div className="w-20 text-right font-bold text-gray-400">Donateur</div>
                      <div className="flex-1 bg-white border border-gray-200 h-14 rounded-xl overflow-hidden flex relative shadow-sm">
                          <div className="bg-green-500 h-full flex items-center justify-center text-white font-bold" style={{width: '96.5%'}}>
                              Don
                          </div>
                          <div className="bg-orange-400 h-full flex items-center justify-center text-white text-[10px] font-bold" style={{width: '3.5%'}}>
                              Frais
                          </div>
                      </div>
                      <div className="w-24 text-xs text-gray-500">
                          Paye le Don <br/>+3.5% (Tech)
                      </div>
                      </div>

                      <div className="flex justify-center text-gray-300"><ArrowDown /></div>

                      <div className="flex items-center gap-4">
                      <div className="w-20 text-right font-bold text-primary">KAMAD</div>
                      <div className="flex-1 border-2 border-dashed border-primary/20 h-16 rounded-xl flex items-center justify-center bg-white">
                          <p className="text-sm text-gray-500 font-medium text-center">Sécurisation, Vérification SOS<br/>& Hébergement</p>
                      </div>
                      <div className="w-24 text-xs text-gray-500">
                          Prélève 5% <br/>(sur la collecte)
                      </div>
                      </div>

                      <div className="flex justify-center text-gray-300"><ArrowDown /></div>

                      <div className="flex items-center gap-4">
                      <div className="w-20 text-right font-bold text-gray-800">Projet</div>
                      <div className="flex-1 bg-green-100 h-14 rounded-xl overflow-hidden flex items-center px-4 border border-green-200 shadow-sm">
                          <span className="font-bold text-green-700">95% du montant collecté</span>
                      </div>
                      <div className="w-24 text-xs text-gray-500">
                          Net perçu
                      </div>
                      </div>
                  </div>
                  <p className="text-xs text-center text-gray-400 mt-6 italic">Exemple: Pour 10.000 FCFA collectés, le bénéficiaire reçoit 9.500 FCFA.</p>
              </div>

              {/* Text details */}
              <div className="space-y-8">
                  <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                      <Coins size={24} />
                  </div>
                  <div>
                      <h4 className="font-bold text-lg text-gray-900 mb-2">Frais de transaction (3.5%)</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">Appliqués au moment du don. Ils couvrent les frais techniques des opérateurs (Orange Money, MTN, Wave) et la sécurité bancaire.</p>
                  </div>
                  </div>

                  <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <Shield size={24} />
                  </div>
                  <div>
                      <h4 className="font-bold text-lg text-gray-900 mb-2">Commission de fonctionnement (5%)</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">Déduite uniquement lors du retrait final des fonds. Elle finance la vérification manuelle des dossiers SOS, le support client local et la maintenance de la plateforme.</p>
                  </div>
                  </div>

                  <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={24} />
                  </div>
                  <div>
                      <h4 className="font-bold text-lg text-gray-900 mb-2">Garantie "Fonds Vérifiés"</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">Pour les campagnes médicales (SOS), nous priorisons le versement direct aux structures de santé (Cliniques, Pharmacies) partenaires lorsque cela est possible, pour garantir l'usage des fonds.</p>
                  </div>
                  </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="max-w-3xl mx-auto border-t border-gray-100 pt-20">
                <div className="text-center mb-12">
                   <h3 className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-2">
                     <HelpCircle className="text-primary" />
                     Besoin d'aide ? (FAQ)
                   </h3>
                   <p className="text-gray-500 mt-2">Les réponses à vos questions les plus fréquentes.</p>
                </div>

                <div className="space-y-4">
                   {faqs.map((faq, index) => (
                     <div key={index} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                        <button 
                          onClick={() => toggleFaq(index)}
                          className="w-full flex justify-between items-center p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                        >
                           <span className="font-bold text-gray-800">{faq.question}</span>
                           {openFaq === index ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-gray-400" />}
                        </button>
                        {openFaq === index && (
                           <div className="p-5 pt-0 text-gray-600 text-sm leading-relaxed bg-gray-50/50 border-t border-gray-100">
                              {faq.answer}
                           </div>
                        )}
                     </div>
                   ))}
                </div>
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 container mx-auto px-4 border-t border-gray-50">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Ils nous font confiance</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
           <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative">
              <span className="text-6xl text-gray-200 absolute top-4 left-4 font-serif">"</span>
              <p className="text-gray-600 italic mb-6 relative z-10">
                "Grâce à la cagnotte lancée sur KAMAD, nous avons pu financer l'opération de ma mère en moins de 48h. La solidarité des ivoiriens est incroyable."
              </p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=200&auto=format&fit=crop" alt="Jean-Marc K" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-gray-900">Jean-Marc K.</p>
                  <p className="text-xs text-gray-500">Campagne "Soins Maman"</p>
                </div>
              </div>
           </div>
           <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative">
              <span className="text-6xl text-gray-200 absolute top-4 left-4 font-serif">"</span>
              <p className="text-gray-600 italic mb-6 relative z-10">
                "Notre association a pu récolter les fonds nécessaires pour la rentrée scolaire de 50 enfants. L'interface est simple et transparente."
              </p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop" alt="Aïcha D" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-gray-900">Aïcha D.</p>
                  <p className="text-xs text-gray-500">ONG Espoir Demain</p>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-gray-50 py-12 border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
           <p className="text-gray-400 font-semibold uppercase tracking-widest text-sm mb-6">Paiements sécurisés par</p>
           <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-xl font-bold font-mono text-orange-600">Orange Money</span>
              <span className="text-xl font-bold font-mono text-yellow-500">MTN MoMo</span>
              <span className="text-xl font-bold font-mono text-blue-600">Moov Money</span>
              <span className="text-xl font-bold font-mono text-sky-500">Wave</span>
              <span className="text-xl font-bold font-mono text-slate-800">Visa / MC</span>
           </div>
        </div>
      </section>
    </div>
  );
};