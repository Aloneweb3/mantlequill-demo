import { useStore } from '@/store';
import type { Bounty } from '@/types';
import { Clock, Users, Lock, ArrowRight } from 'lucide-react';

interface BountyCardProps {
  bounty: Bounty;
  variant?: 'default' | 'compact' | 'dashboard';
}

export function BountyCard({ bounty, variant = 'default' }: BountyCardProps) {
  const { setView, selectBounty } = useStore();

  const handleClick = () => {
    selectBounty(bounty);
    setView('bounty-detail');
  };

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) return 'Ended';
    if (diffDays === 1) return '1 day left';
    return `${diffDays} days left`;
  };

  if (variant === 'compact') {
    return (
      <div 
        onClick={handleClick}
        className="glass rounded-xl p-4 hover-lift cursor-pointer group"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm truncate group-hover:text-accent transition-colors">
              {bounty.title}
            </h4>
            <p className="text-[#A7ACB8] text-xs mt-1">{bounty.sponsor.name}</p>
          </div>
          <div className="flex items-center gap-1.5 text-accent font-mono text-sm font-medium">
            <Lock className="w-3 h-3" />
            {bounty.prize.toLocaleString()} {bounty.prizeToken}
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3 text-xs text-[#A7ACB8]">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDeadline(bounty.deadline)}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {bounty.submissionCount}/{bounty.maxSubmissions}
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'dashboard') {
    return (
      <div className="glass rounded-xl p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img 
              src={bounty.sponsor.logo} 
              alt={bounty.sponsor.name}
              className="w-10 h-10 rounded-lg"
            />
            <div>
              <h4 className="font-semibold text-sm">{bounty.title}</h4>
              <p className="text-[#A7ACB8] text-xs">{bounty.sponsor.name}</p>
            </div>
          </div>
          <div className="locked-badge">
            <Lock className="w-3 h-3" />
            {bounty.prize.toLocaleString()} {bounty.prizeToken}
          </div>
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-4 text-xs text-[#A7ACB8]">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDeadline(bounty.deadline)}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {bounty.submissionCount} submissions
            </span>
          </div>
          <button 
            onClick={handleClick}
            className="text-accent text-sm font-medium flex items-center gap-1 hover:underline"
          >
            View <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={handleClick}
      className="glass rounded-2xl p-6 hover-lift cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <img 
            src={bounty.sponsor.logo} 
            alt={bounty.sponsor.name}
            className="w-12 h-12 rounded-xl"
          />
          <div>
            <p className="text-[#A7ACB8] text-xs uppercase tracking-wider">{bounty.sponsor.name}</p>
            <h3 className="font-semibold text-lg group-hover:text-accent transition-colors line-clamp-1">
              {bounty.title}
            </h3>
          </div>
        </div>
        <div className="locked-badge text-sm">
          <Lock className="w-3.5 h-3.5" />
          LOCKED
        </div>
      </div>

      {/* Prize */}
      <div className="mt-4">
        <span className="text-2xl font-bold text-accent font-mono">
          {bounty.prize.toLocaleString()} {bounty.prizeToken}
        </span>
      </div>

      {/* Description */}
      <p className="text-[#A7ACB8] text-sm mt-3 line-clamp-2">
        {bounty.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="px-2.5 py-1 bg-white/5 rounded-full text-xs text-[#A7ACB8]">
          {bounty.category}
        </span>
        {bounty.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="px-2.5 py-1 bg-white/5 rounded-full text-xs text-[#A7ACB8]">
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5">
        <div className="flex items-center gap-4 text-sm text-[#A7ACB8]">
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {formatDeadline(bounty.deadline)}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            {bounty.submissionCount}/{bounty.maxSubmissions}
          </span>
        </div>
        <span className="text-accent text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          View Details <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
}
