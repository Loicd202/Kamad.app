import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PlusCircle, Search, LogOut, User, Mail, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: 'Découvrir', path: '/' },
    { name: 'Comment ça marche', path: '/#how-it-works' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Banner / Utility Bar */}
      <div className="bg-slate-900 text-slate-300 py-2.5 text-xs font-medium relative z-50 border-b border-slate-800">
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Left Side (Contact Info - Center on mobile if alone, or keep left) */}
          <div className="flex items-center gap-6 mx-auto sm:mx-0">
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <Mail size={14} className="text-primary" /> contact@kamad.ci
            </span>
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
              <Phone size={14} className="text-primary" /> +225 07 49 55 10 13
            </span>
          </div>

          {/* Right Side (Utility Links) - REMOVED */}
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg group-hover:scale-105 transition-transform">
                K
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-900 tracking-tight leading-none">KAMAD</span>
                <span className="text-[0.6rem] font-bold text-primary tracking-widest uppercase">Crowdfunding</span>
              </div>
            </Link>

            {/* Desktop Search & Nav */}
            <div className="hidden md:flex items-center flex-1 ml-12 gap-8">
               <div className="relative w-full max-w-sm">
                  <input 
                    type="text" 
                    placeholder="Rechercher une cagnotte..." 
                    className="w-full bg-gray-100 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                  <Search className="absolute left-3.5 top-2.5 text-gray-400" size={18} />
               </div>
               
               <div className="flex items-center gap-6">
                 {navLinks.map((link) => (
                   <a
                     key={link.path}
                     href={link.path}
                     className={`font-medium text-sm transition-colors ${
                       isActive(link.path) ? 'text-primary' : 'text-gray-600 hover:text-primary'
                     }`}
                   >
                     {link.name}
                   </a>
                 ))}
                 {user?.role === 'ADMIN' && (
                   <Link to="/admin" className="text-sm font-medium text-gray-500 hover:text-primary">Admin</Link>
                 )}
               </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/create"
                className="bg-primary hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2 text-sm"
              >
                <PlusCircle size={18} />
                Lancer une cagnotte
              </Link>

              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                     <span className="text-sm font-semibold text-gray-700 ml-2">{user.name.split(' ')[0]}</span>
                     {user.avatar ? (
                       <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full" />
                     ) : (
                       <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"><User size={16}/></div>
                     )}
                  </button>

                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in-up">
                      <div className="px-4 py-2 border-b border-gray-50">
                        <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                      <button 
                        onClick={() => {
                          logout();
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <LogOut size={16} /> Se déconnecter
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                   <Link to="/login" className="text-gray-600 hover:text-primary font-semibold text-sm px-3 py-2">Se connecter</Link>
                   <Link to="/signup" className="bg-gray-900 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-800 transition-colors">S'inscrire</Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-600 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-2xl animate-fade-in-down h-screen z-50">
            <div className="px-4 py-6 space-y-4">
              {user && (
                 <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-xl">
                   <img src={user.avatar || "https://i.pravatar.cc/150"} alt="" className="w-12 h-12 rounded-full" />
                   <div>
                     <p className="font-bold">{user.name}</p>
                     <p className="text-xs text-gray-500">{user.email}</p>
                   </div>
                 </div>
              )}

              {navLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg font-medium text-gray-700"
                >
                  {link.name}
                </a>
              ))}
              
              {user?.role === 'ADMIN' && (
                 <Link to="/admin" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-gray-700">Admin</Link>
              )}
              
              <div className="h-px bg-gray-100 my-4"></div>
              
              <Link
                to="/create"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-primary text-white py-3.5 rounded-xl font-bold shadow-md"
              >
                Lancer une cagnotte
              </Link>

              {!user ? (
                 <div className="grid grid-cols-2 gap-4 mt-4">
                   <Link to="/login" onClick={() => setIsOpen(false)} className="text-center py-3 border border-gray-200 rounded-xl font-semibold">Connexion</Link>
                   <Link to="/signup" onClick={() => setIsOpen(false)} className="text-center py-3 bg-gray-900 text-white rounded-xl font-semibold">Inscription</Link>
                 </div>
              ) : (
                 <button onClick={() => { logout(); setIsOpen(false); }} className="w-full text-center py-3 text-red-600 font-semibold mt-4">Se déconnecter</button>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};