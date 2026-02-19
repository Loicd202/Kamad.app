import React, { useState } from 'react';
import { X, Smartphone, CreditCard } from 'lucide-react';
import { DONOR_FEE_PERCENTAGE } from '../constants';

interface DonationModalProps {
  campaignTitle: string;
  onClose: () => void;
  onDonate: (amount: number, name: string, message: string, anonymous: boolean) => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({ campaignTitle, onClose, onDonate }) => {
  const [amount, setAmount] = useState<number | ''>('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [step, setStep] = useState<1 | 2>(1); // 1: Details, 2: Payment Simulation

  const fees = amount ? Number(amount) * DONOR_FEE_PERCENTAGE : 0;
  const total = amount ? Number(amount) + fees : 0;

  const handleNext = () => {
    if (!amount || Number(amount) < 500) return alert("Le montant minimum est de 500 FCFA");
    if (!name && !anonymous) return alert("Veuillez entrer votre nom ou choisir l'anonymat");
    setStep(2);
  };

  const handlePayment = () => {
    // Simulate CinetPay Processing
    const finalName = anonymous ? 'Anonyme' : name;
    onDonate(Number(amount), finalName, message, anonymous);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-fade-in-up">
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 flex justify-between items-center border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Faire un don</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 mb-2">
                Vous soutenez : <span className="font-semibold text-primary">{campaignTitle}</span>
              </p>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Montant du don (FCFA)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg font-bold text-gray-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="Ex: 5000"
                  min="500"
                />
              </div>

              {amount && (
                <div className="bg-orange-50 p-3 rounded-lg text-sm text-orange-800">
                  <div className="flex justify-between mb-1">
                     <span>Frais de plateforme (3.5%)</span>
                     <span className="font-semibold">+{Math.round(fees)} FCFA</span>
                  </div>
                  <p className="text-xs text-orange-600/80 italic border-t border-orange-200/50 pt-1 mt-1">
                     Ces frais permettent de couvrir les coûts de transaction Mobile Money et la maintenance technique de la plateforme.
                  </p>
                </div>
              )}

              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                   <label className="block text-sm font-medium text-gray-700">Votre Nom</label>
                   <label className="flex items-center text-sm text-gray-500 gap-2 cursor-pointer">
                     <input 
                       type="checkbox" 
                       checked={anonymous}
                       onChange={(e) => setAnonymous(e.target.checked)}
                       className="rounded text-primary focus:ring-primary"
                     />
                     Rester anonyme
                   </label>
                </div>
                {!anonymous && (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Votre Prénom et Nom"
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message d'encouragement (Optionnel)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary outline-none text-sm"
                  rows={2}
                  placeholder="Allez courage !"
                />
              </div>

              <div className="pt-2">
                 <div className="flex justify-between items-center text-lg font-bold text-gray-900 border-t pt-4">
                    <span>Total à payer</span>
                    <span>{Math.round(total)} FCFA</span>
                 </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-colors mt-2"
              >
                Continuer
              </button>
            </div>
          ) : (
            <div className="space-y-6 text-center">
              <h4 className="text-lg font-semibold text-gray-800">Choisissez votre moyen de paiement</h4>
              <p className="text-sm text-gray-500">Intégration sécurisée via CinetPay</p>
              
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handlePayment}
                  className="flex flex-col items-center justify-center p-4 border-2 border-gray-100 rounded-xl hover:border-primary hover:bg-orange-50 transition-all"
                >
                   <Smartphone className="text-orange-500 mb-2" size={32} />
                   <span className="font-semibold text-sm">Mobile Money</span>
                   <span className="text-xs text-gray-400">Orange, MTN, Moov, Wave</span>
                </button>
                <button 
                  onClick={handlePayment}
                  className="flex flex-col items-center justify-center p-4 border-2 border-gray-100 rounded-xl hover:border-primary hover:bg-orange-50 transition-all"
                >
                   <CreditCard className="text-blue-600 mb-2" size={32} />
                   <span className="font-semibold text-sm">Carte Bancaire</span>
                   <span className="text-xs text-gray-400">Visa, Mastercard</span>
                </button>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg text-xs text-gray-500 text-left">
                <p>⚠️ Ceci est une simulation. En cliquant, le paiement sera considéré comme validé instantanément pour la démo.</p>
              </div>

              <button
                onClick={() => setStep(1)}
                className="text-gray-500 text-sm hover:underline"
              >
                Retour
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};