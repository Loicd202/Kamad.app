import { Campaign, CampaignStatus, Category, Donor, User } from '../types';

// Initial Mock Data
const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    title: 'Opération Cœur pour Amina',
    description: "Amina, 5 ans, doit subir une opération à cœur ouvert en urgence. Nous avons besoin de votre aide pour financer les frais médicaux non couverts par l'assurance. Chaque geste compte pour sauver cette petite fille pleine de vie.\n\nLe diagnostic est tombé il y a deux semaines : une malformation cardiaque congénitale qui nécessite une intervention rapide à l'Institut de Cardiologie d'Abidjan. Le devis s'élève à 2 000 000 FCFA, une somme impossible à réunir pour ses parents, commerçants au marché d'Adjamé.\n\nNous en appelons à votre solidarité. Les fonds seront versés directement à l'hôpital.",
    category: Category.SOS,
    targetAmount: 2000000,
    currentAmount: 1450000,
    imageUrl: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?q=80&w=1200&auto=format&fit=crop', // Maman et enfant africains
    organizerName: 'Famille Koné',
    status: CampaignStatus.ACTIVE,
    visibility: 'PUBLIC',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    proofDocuments: ['certificat_medical.pdf', 'devis_hopital.pdf'],
    updates: [
      {
        id: 'u1',
        date: new Date(Date.now() - 86400000 * 1).toISOString(),
        title: 'Merci pour ce démarrage incroyable !',
        content: "Nous avons dépassé les 50% grâce à vous. Amina est fatiguée mais garde le sourire. Continuez à partager !"
      }
    ],
    donors: [
      { id: 'd1', name: 'Moussa T.', amount: 50000, date: new Date().toISOString(), anonymous: false, message: 'Courage à la famille!' },
      { id: 'd2', name: 'Anonyme', amount: 10000, date: new Date().toISOString(), anonymous: true },
      { id: 'd3', name: 'Sarah K.', amount: 25000, date: new Date(Date.now() - 100000).toISOString(), anonymous: false, message: 'Dieu vous garde.' },
    ]
  },
  {
    id: '2',
    title: 'Nettoyage Plage Grand-Bassam',
    description: "Notre association 'Plages Propres' organise une grande journée de nettoyage ce samedi. Les fonds serviront à acheter du matériel (sacs, gants, pelles) et à nourrir les bénévoles.\n\nLa pollution plastique menace notre littoral. Rejoignez-nous pour une action concrète !",
    category: Category.IMPACT,
    targetAmount: 500000,
    currentAmount: 125000,
    imageUrl: 'https://images.unsplash.com/photo-1534234828563-02511c97036b?q=80&w=1200&auto=format&fit=crop', // Communauté rassemblée
    organizerName: 'Assoc. Plages Propres',
    status: CampaignStatus.ACTIVE,
    visibility: 'PUBLIC',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    proofDocuments: [],
    updates: [],
    donors: []
  },
  {
    id: '3',
    title: 'Anniversaire Surprise de Maman',
    description: "Pour les 60 ans de notre mère, nous voulons lui offrir le pèlerinage dont elle rêve depuis toujours. Merci à tous les cousins et amis de participer !",
    category: Category.LIFE,
    targetAmount: 3000000,
    currentAmount: 200000,
    imageUrl: 'https://images.unsplash.com/photo-1596541539266-963d091db876?q=80&w=1200&auto=format&fit=crop', // Femmes africaines en fête
    organizerName: 'Les Enfants Diop',
    status: CampaignStatus.ACTIVE,
    visibility: 'PUBLIC',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    proofDocuments: [],
    updates: [],
    donors: []
  },
  {
    id: '4',
    title: 'Aide Sinistrés Abobo',
    description: "Suite aux dernières pluies, plusieurs familles ont tout perdu. Aidons-les à se reloger temporairement.",
    category: Category.SOS,
    targetAmount: 1000000,
    currentAmount: 0,
    imageUrl: 'https://images.unsplash.com/photo-1518481612222-68bbe828ecd1?q=80&w=1200&auto=format&fit=crop', // Village/Rue africaine après pluie (contexte générique)
    organizerName: 'ONG Solidarité',
    status: CampaignStatus.ACTIVE, // Automatiquement actif comme demandé
    visibility: 'PUBLIC',
    createdAt: new Date().toISOString(),
    proofDocuments: ['photos_degats.jpg'],
    updates: [],
    donors: []
  }
];

class MockDB {
  private campaigns: Campaign[] = [...INITIAL_CAMPAIGNS];
  private users: (User & { password: string })[] = []; // Store users with passwords
  private listeners: (() => void)[] = [];

  constructor() {
    // Load from local storage if available
    const savedCampaigns = localStorage.getItem('kamad_campaigns');
    if (savedCampaigns) {
      this.campaigns = JSON.parse(savedCampaigns);
    }

    const savedUsers = localStorage.getItem('kamad_users');
    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
    } else {
        // Default demo user
        this.users.push({
            id: 'admin1',
            name: 'Administrateur',
            email: 'admin@kamad.ci',
            password: 'admin',
            role: 'ADMIN',
            avatar: 'https://ui-avatars.com/api/?name=Admin+Kamad&background=0F766E&color=fff'
        });
    }
  }

  private persist() {
    localStorage.setItem('kamad_campaigns', JSON.stringify(this.campaigns));
    localStorage.setItem('kamad_users', JSON.stringify(this.users));
    this.notify();
  }

  private notify() {
    this.listeners.forEach(cb => cb());
  }

  subscribe(callback: () => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  // --- Campaign Methods ---

  getCampaigns(filterStatus?: CampaignStatus): Campaign[] {
    if (filterStatus) {
      return this.campaigns.filter(c => c.status === filterStatus);
    }
    return this.campaigns;
  }

  getCampaignById(id: string): Campaign | undefined {
    return this.campaigns.find(c => c.id === id);
  }

  addCampaign(campaign: Omit<Campaign, 'id' | 'createdAt' | 'currentAmount' | 'donors' | 'status' | 'updates'>): Campaign {
    const newCampaign: Campaign = {
      ...campaign,
      id: Math.random().toString(36).substring(7),
      currentAmount: 0,
      donors: [],
      updates: [],
      status: CampaignStatus.ACTIVE, // Changé de PENDING à ACTIVE pour publication immédiate
      createdAt: new Date().toISOString(),
    };
    this.campaigns.unshift(newCampaign);
    this.persist();
    return newCampaign;
  }

  addDonation(campaignId: string, donor: Omit<Donor, 'id' | 'date'>) {
    const campaign = this.campaigns.find(c => c.id === campaignId);
    if (campaign) {
      const newDonor: Donor = {
        ...donor,
        id: Math.random().toString(36).substring(7),
        date: new Date().toISOString()
      };
      campaign.donors.unshift(newDonor);
      campaign.currentAmount += donor.amount;
      this.persist();
    }
  }

  updateStatus(campaignId: string, status: CampaignStatus) {
    const campaign = this.campaigns.find(c => c.id === campaignId);
    if (campaign) {
      campaign.status = status;
      this.persist();
    }
  }

  requestWithdrawal(campaignId: string) {
    const campaign = this.campaigns.find(c => c.id === campaignId);
    if (campaign) {
      campaign.withdrawalRequested = true;
      this.persist();
    }
  }

  // --- User Methods ---

  registerUser(name: string, email: string, password: string): User {
      if (this.users.some(u => u.email === email)) {
          throw new Error("Cet email est déjà utilisé.");
      }
      const newUser = {
          id: Math.random().toString(36).substring(7),
          name,
          email,
          password, // In real app, hash this!
          role: 'USER' as const,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=F97316&color=fff`
      };
      this.users.push(newUser);
      this.persist();
      // Return user without password
      const { password: _, ...userWithoutPassword } = newUser;
      return userWithoutPassword;
    }

  loginUser(email: string, password: string): User {
      const user = this.users.find(u => u.email === email && u.password === password);
      if (!user) {
          throw new Error("Email ou mot de passe incorrect.");
      }
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
  }
}

export const db = new MockDB();