import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8" id="contact">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold">K</div>
              <span className="text-xl font-bold">KAMAD</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              La première plateforme de financement participatif sécurisée en Afrique de l'Ouest. Nous connectons la générosité aux besoins réels pour un impact immédiat.
            </p>
            <div className="flex gap-4 pt-2">
               <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Facebook size={18}/></a>
               <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Instagram size={18}/></a>
               <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Twitter size={18}/></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Découvrir</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors flex items-center gap-2">➤ Cagnottes à la une</Link></li>
              <li><Link to="/create" className="hover:text-primary transition-colors flex items-center gap-2">➤ Lancer un projet</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">➤ Témoignages</a></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">➤ Devenir partenaire</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
             <h4 className="text-white font-bold mb-6 text-lg">Aide & Support</h4>
             <ul className="space-y-3 text-sm">
              <li><a href="/#how-it-works" className="hover:text-primary transition-colors">Comment ça marche ?</a></li>
              <li><a href="/#help" className="hover:text-primary transition-colors">Foire aux questions (FAQ)</a></li>
              <li><a href="/#help" className="hover:text-primary transition-colors">Transparence & Frais</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Politique de sécurité</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contactez-nous</h4>
            <ul className="space-y-4 text-sm">
               <li className="flex items-start gap-3">
                 <MapPin size={20} className="text-primary flex-shrink-0 mt-1" />
                 <span>Abidjan, Cocody Riviera 2<br/>Immeuble Alpha, 2ème étage<br/>Côte d'Ivoire</span>
               </li>
               <li className="flex items-center gap-3">
                 <Phone size={20} className="text-primary flex-shrink-0" />
                 <div className="flex flex-col">
                    <span className="font-bold text-white">+225 07 49 55 10 13</span>
                    <span className="text-xs">Service client</span>
                 </div>
               </li>
               <li className="flex items-center gap-3">
                 <Mail size={20} className="text-primary flex-shrink-0" />
                 <a href="mailto:contact@kamad.ci" className="hover:text-white">contact@kamad.ci</a>
               </li>
               <li className="flex items-center gap-3">
                 <Clock size={20} className="text-primary flex-shrink-0" />
                 <span>Lun - Ven: 8h00 - 18h00<br/>Sam: 9h00 - 14h00</span>
               </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
           <p>&copy; 2025 Kamad Inc. Tous droits réservés.</p>
           <div className="flex gap-6">
              <a href="#" className="hover:text-white">Conditions d'utilisation</a>
              <a href="#" className="hover:text-white">Politique de confidentialité</a>
              <a href="#" className="hover:text-white">Mentions légales</a>
           </div>
        </div>
      </div>
    </footer>
  );
};