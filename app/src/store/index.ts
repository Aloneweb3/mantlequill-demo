import { create } from 'zustand';
import type { Bounty, Submission, Writer, Project, WalletState, View } from '@/types';

interface AppState {
  currentView: View;
  selectedBounty: Bounty | null;
  wallet: WalletState;
  currentWriter: Writer | null;
  currentProject: Project | null;
  bounties: Bounty[];
  submissions: Submission[];
  writers: Writer[];
  
  // Actions
  setView: (view: View) => void;
  selectBounty: (bounty: Bounty | null) => void;
  connectWallet: () => void;
  disconnectWallet: () => void;
  submitWork: (bountyId: string, content: string) => Submission;
  evaluateSubmission: (submissionId: string) => void;
  approveSubmission: (submissionId: string) => void;
  rejectSubmission: (submissionId: string) => void;
  postBounty: (bounty: Omit<Bounty, 'id' | 'submissionCount' | 'escrowLocked' | 'status'>) => Bounty;
}

// Mock data
const mockBounties: Bounty[] = [
  {
    id: '1',
    title: 'EigenDA Explained',
    description: 'Create a comprehensive explainer article about EigenDA and its integration with Mantle Network. Cover the technical architecture, benefits for data availability, and real-world use cases.',
    prize: 1000,
    prizeToken: 'MNT',
    deadline: '2026-04-05T23:59:59Z',
    submissionCount: 12,
    maxSubmissions: 20,
    sponsor: {
      name: 'EigenLayer',
      logo: 'https://placehold.co/40x40/00F0A8/0B0B0D?text=E',
    },
    category: 'Infrastructure',
    tags: ['DeFi', 'Data Availability', 'Technical'],
    requirements: [
      'Minimum 1500 words',
      'Include technical diagrams',
      'Cover Mantle integration',
      'Publish on Medium or Mirror',
    ],
    escrowLocked: true,
    qualityThreshold: 70,
    status: 'active',
  },
  {
    id: '2',
    title: 'Mantle L2 Costs Deep Dive',
    description: 'Analyze and explain the cost benefits of building on Mantle L2 compared to other Layer 2 solutions. Include gas fee comparisons and transaction throughput analysis.',
    prize: 800,
    prizeToken: 'MNT',
    deadline: '2026-04-07T23:59:59Z',
    submissionCount: 8,
    maxSubmissions: 15,
    sponsor: {
      name: 'Mantle Network',
      logo: 'https://placehold.co/40x40/00F0A8/0B0B0D?text=M',
    },
    category: 'Research',
    tags: ['L2', 'Costs', 'Analysis'],
    requirements: [
      'Minimum 2000 words',
      'Include cost comparison tables',
      'Benchmark against other L2s',
      'Provide data sources',
    ],
    escrowLocked: true,
    qualityThreshold: 75,
    status: 'active',
  },
  {
    id: '3',
    title: 'Restaking Risks (Twitter Thread)',
    description: 'Create an educational Twitter thread explaining the risks and rewards of restaking on EigenLayer. Make it accessible to non-technical audiences.',
    prize: 500,
    prizeToken: 'MNT',
    deadline: '2026-04-10T23:59:59Z',
    submissionCount: 5,
    maxSubmissions: 25,
    sponsor: {
      name: 'RestakeDAO',
      logo: 'https://placehold.co/40x40/00F0A8/0B0B0D?text=R',
    },
    category: 'DeFi',
    tags: ['Restaking', 'Risk', 'Twitter'],
    requirements: [
      'Minimum 10 tweets',
      'Include risk disclaimers',
      'Use clear analogies',
      'Tag relevant protocols',
    ],
    escrowLocked: true,
    qualityThreshold: 65,
    status: 'active',
  },
  {
    id: '4',
    title: 'Mantle Gaming Ecosystem Overview',
    description: 'Write a comprehensive overview of the gaming projects building on Mantle Network. Include project spotlights, tokenomics analysis, and user onboarding guides.',
    prize: 750,
    prizeToken: 'MNT',
    deadline: '2026-04-08T23:59:59Z',
    submissionCount: 3,
    maxSubmissions: 12,
    sponsor: {
      name: 'GameFi Mantle',
      logo: 'https://placehold.co/40x40/00F0A8/0B0B0D?text=G',
    },
    category: 'Gaming',
    tags: ['GameFi', 'Overview', 'Guide'],
    requirements: [
      'Minimum 1800 words',
      'Cover 5+ projects',
      'Include gameplay screenshots',
      'Add tokenomics section',
    ],
    escrowLocked: true,
    qualityThreshold: 70,
    status: 'active',
  },
];

const mockWriters: Writer[] = [
  {
    id: '1',
    name: 'Alex Chen',
    avatar: 'https://placehold.co/80x80/00F0A8/0B0B0D?text=AC',
    reputationScore: 2450,
    xp: 2450,
    level: 'Expert',
    categoryBreakdown: [
      { category: 'DeFi', submissions: 15, approved: 12 },
      { category: 'Infrastructure', submissions: 8, approved: 7 },
      { category: 'Research', submissions: 5, approved: 4 },
    ],
    submissions: [
      {
        id: 's1',
        bountyId: '1',
        bountyTitle: 'EigenDA Explained',
        writerId: '1',
        writerName: 'Alex Chen',
        content: 'Submission content...',
        status: 'approved',
        submittedAt: '2026-03-20T10:00:00Z',
        aiScores: { originality: 85, alignment: 90, quality: 88, overall: 88 },
      },
      {
        id: 's2',
        bountyId: '2',
        bountyTitle: 'Mantle L2 Costs Deep Dive',
        writerId: '1',
        writerName: 'Alex Chen',
        content: 'Submission content...',
        status: 'paid',
        submittedAt: '2026-03-15T14:30:00Z',
        aiScores: { originality: 92, alignment: 88, quality: 90, overall: 90 },
      },
      {
        id: 's3',
        bountyId: '3',
        bountyTitle: 'Restaking Risks (Twitter Thread)',
        writerId: '1',
        writerName: 'Alex Chen',
        content: 'Submission content...',
        status: 'pending',
        submittedAt: '2026-03-25T09:00:00Z',
      },
    ],
    connectedPlatforms: [
      { name: 'Twitter', connected: true, reputation: 12500 },
      { name: 'Mirror', connected: true, reputation: 3400 },
      { name: 'Medium', connected: false },
    ],
  },
  {
    id: '2',
    name: 'Sarah Kim',
    avatar: 'https://placehold.co/80x80/00F0A8/0B0B0D?text=SK',
    reputationScore: 1240,
    xp: 1240,
    level: 'Advanced',
    categoryBreakdown: [
      { category: 'Gaming', submissions: 10, approved: 8 },
      { category: 'DeFi', submissions: 6, approved: 4 },
    ],
    submissions: [
      {
        id: 's4',
        bountyId: '4',
        bountyTitle: 'Mantle Gaming Ecosystem Overview',
        writerId: '2',
        writerName: 'Sarah Kim',
        content: 'Submission content...',
        status: 'approved',
        submittedAt: '2026-03-22T16:00:00Z',
        aiScores: { originality: 78, alignment: 82, quality: 80, overall: 80 },
      },
    ],
    connectedPlatforms: [
      { name: 'Twitter', connected: true, reputation: 5600 },
      { name: 'Mirror', connected: false },
      { name: 'Medium', connected: true, reputation: 1200 },
    ],
  },
  {
    id: '3',
    name: 'Mike Johnson',
    avatar: 'https://placehold.co/80x80/00F0A8/0B0B0D?text=MJ',
    reputationScore: 890,
    xp: 890,
    level: 'Intermediate',
    categoryBreakdown: [
      { category: 'Research', submissions: 4, approved: 3 },
      { category: 'Infrastructure', submissions: 3, approved: 2 },
    ],
    submissions: [],
    connectedPlatforms: [
      { name: 'Twitter', connected: true, reputation: 2100 },
      { name: 'Mirror', connected: false },
      { name: 'Medium', connected: false },
    ],
  },
];

const mockProject: Project = {
  id: 'p1',
  name: 'Mantle Labs',
  logo: 'https://placehold.co/60x60/00F0A8/0B0B0D?text=ML',
  escrowBalance: 15000,
  postedBounties: [mockBounties[1]],
  submissionsQueue: [
    {
      id: 'sq1',
      bountyId: '2',
      bountyTitle: 'Mantle L2 Costs Deep Dive',
      writerId: '1',
      writerName: 'Alex Chen',
      content: 'Full analysis of Mantle L2 costs compared to Arbitrum and Optimism...',
      status: 'pending',
      submittedAt: '2026-03-26T10:00:00Z',
      aiScores: { originality: 88, alignment: 85, quality: 87, overall: 87 },
    },
    {
      id: 'sq2',
      bountyId: '2',
      bountyTitle: 'Mantle L2 Costs Deep Dive',
      writerId: '2',
      writerName: 'Sarah Kim',
      content: 'Comprehensive cost breakdown with benchmarks...',
      status: 'pending',
      submittedAt: '2026-03-25T14:30:00Z',
      aiScores: { originality: 75, alignment: 80, quality: 78, overall: 78 },
    },
  ],
};

export const useStore = create<AppState>((set, get) => ({
  currentView: 'landing',
  selectedBounty: null,
  wallet: {
    connected: false,
    address: null,
    balance: 0,
  },
  currentWriter: mockWriters[0],
  currentProject: mockProject,
  bounties: mockBounties,
  submissions: [],
  writers: mockWriters,

  setView: (view) => set({ currentView: view }),
  
  selectBounty: (bounty) => set({ selectedBounty: bounty }),
  
  connectWallet: () => {
    const mockAddress = '0x7a3f...8d2e';
    set({
      wallet: {
        connected: true,
        address: mockAddress,
        balance: 2500.5,
      },
    });
  },
  
  disconnectWallet: () => {
    set({
      wallet: {
        connected: false,
        address: null,
        balance: 0,
      },
    });
  },
  
  submitWork: (bountyId, content) => {
    const submission: Submission = {
      id: `s${Date.now()}`,
      bountyId,
      bountyTitle: get().bounties.find(b => b.id === bountyId)?.title || '',
      writerId: get().currentWriter?.id || '',
      writerName: get().currentWriter?.name || '',
      content,
      status: 'pending',
      submittedAt: new Date().toISOString(),
    };
    
    set(state => ({
      submissions: [...state.submissions, submission],
    }));
    
    return submission;
  },
  
  evaluateSubmission: (submissionId) => {
    set(state => ({
      submissions: state.submissions.map(s =>
        s.id === submissionId
          ? {
              ...s,
              status: 'evaluating',
              aiScores: {
                originality: Math.floor(Math.random() * 30) + 70,
                alignment: Math.floor(Math.random() * 30) + 70,
                quality: Math.floor(Math.random() * 30) + 70,
                overall: Math.floor(Math.random() * 25) + 70,
              },
            }
          : s
      ),
    }));
  },
  
  approveSubmission: (submissionId) => {
    set(state => ({
      submissions: state.submissions.map(s =>
        s.id === submissionId ? { ...s, status: 'approved' } : s
      ),
    }));
  },
  
  rejectSubmission: (submissionId) => {
    set(state => ({
      submissions: state.submissions.map(s =>
        s.id === submissionId ? { ...s, status: 'rejected' } : s
      ),
    }));
  },
  
  postBounty: (bountyData) => {
    const newBounty: Bounty = {
      ...bountyData,
      id: `b${Date.now()}`,
      submissionCount: 0,
      escrowLocked: true,
      status: 'active',
    };
    
    set(state => ({
      bounties: [...state.bounties, newBounty],
    }));
    
    return newBounty;
  },
}));
