export interface Bounty {
  id: string;
  title: string;
  description: string;
  prize: number;
  prizeToken: string;
  deadline: string;
  submissionCount: number;
  maxSubmissions: number;
  sponsor: {
    name: string;
    logo: string;
  };
  category: string;
  tags: string[];
  requirements: string[];
  escrowLocked: boolean;
  qualityThreshold: number;
  status: 'active' | 'closed' | 'filled';
}

export interface Submission {
  id: string;
  bountyId: string;
  bountyTitle: string;
  writerId: string;
  writerName: string;
  content: string;
  status: 'pending' | 'evaluating' | 'approved' | 'rejected' | 'paid';
  submittedAt: string;
  aiScores?: {
    originality: number;
    alignment: number;
    quality: number;
    overall: number;
  };
  evaluationStatus?: 'pass' | 'fail';
}

export interface Writer {
  id: string;
  name: string;
  avatar: string;
  reputationScore: number;
  xp: number;
  level: string;
  categoryBreakdown: {
    category: string;
    submissions: number;
    approved: number;
  }[];
  submissions: Submission[];
  connectedPlatforms: {
    name: string;
    connected: boolean;
    reputation?: number;
  }[];
}

export interface Project {
  id: string;
  name: string;
  logo: string;
  escrowBalance: number;
  postedBounties: Bounty[];
  submissionsQueue: Submission[];
}

export interface WalletState {
  connected: boolean;
  address: string | null;
  balance: number;
}

export type View = 
  | 'landing' 
  | 'bounties' 
  | 'bounty-detail' 
  | 'submit' 
  | 'writer-profile' 
  | 'project-dashboard' 
  | 'post-bounty';

export interface AppState {
  currentView: View;
  selectedBounty: Bounty | null;
  wallet: WalletState;
  currentWriter: Writer | null;
  currentProject: Project | null;
}
