import { useStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  Lock, 
  CheckCircle, 
  AlertCircle,
  FileText,
  Sparkles,
  Shield,
  Wallet
} from 'lucide-react';

export function BountyDetailPage() {
  const { selectedBounty, setView, wallet } = useStore();

  if (!selectedBounty) {
    return (
      <div className="min-h-screen bg-[#0B0B0D] pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#A7ACB8]">No bounty selected</p>
          <Button onClick={() => setView('bounties')} className="btn-primary mt-4">
            Browse Bounties
          </Button>
        </div>
      </div>
    );
  }

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) return 'Ended';
    if (diffDays === 1) return '1 day left';
    return `${diffDays} days left`;
  };

  const handleSubmit = () => {
    if (!wallet.connected) {
      // Show connect wallet prompt
      return;
    }
    setView('submit');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] pt-24 pb-12">
      <div className="w-full px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setView('bounties')}
            className="flex items-center gap-2 text-[#A7ACB8] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Bounties
          </button>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Bounty Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header Card */}
              <div className="glass rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={selectedBounty.sponsor.logo} 
                      alt={selectedBounty.sponsor.name}
                      className="w-14 h-14 rounded-xl"
                    />
                    <div>
                      <p className="text-[#A7ACB8] text-sm uppercase tracking-wider">
                        {selectedBounty.sponsor.name}
                      </p>
                      <h1 className="text-2xl md:text-3xl font-bold">{selectedBounty.title}</h1>
                    </div>
                  </div>
                  <div className="locked-badge text-sm">
                    <Lock className="w-4 h-4" />
                    LOCKED
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="secondary" className="bg-white/5 text-[#A7ACB8]">
                    {selectedBounty.category}
                  </Badge>
                  {selectedBounty.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-white/5 text-[#A7ACB8]">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <span className="flex items-center gap-2 text-[#A7ACB8]">
                    <Clock className="w-4 h-4" />
                    {formatDeadline(selectedBounty.deadline)}
                  </span>
                  <span className="flex items-center gap-2 text-[#A7ACB8]">
                    <Users className="w-4 h-4" />
                    {selectedBounty.submissionCount}/{selectedBounty.maxSubmissions} submissions
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent" />
                  Brief
                </h2>
                <p className="text-[#A7ACB8] leading-relaxed">
                  {selectedBounty.description}
                </p>
              </div>

              {/* Requirements */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  Requirements
                </h2>
                <ul className="space-y-3">
                  {selectedBounty.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-accent text-xs font-medium">{index + 1}</span>
                      </span>
                      <span className="text-[#A7ACB8]">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI Quality Checkpoints */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  AI Quality Checkpoints
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      title: 'Originality',
                      description: 'Checks for plagiarism and unique insights',
                      score: '85%',
                    },
                    {
                      title: 'Alignment',
                      description: 'Verifies content matches bounty requirements',
                      score: '90%',
                    },
                    {
                      title: 'Quality',
                      description: 'Assesses writing clarity and depth',
                      score: '88%',
                    },
                  ].map((checkpoint) => (
                    <div key={checkpoint.title} className="bg-white/5 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{checkpoint.title}</span>
                        <span className="text-accent font-mono text-sm">{checkpoint.score}</span>
                      </div>
                      <p className="text-[#A7ACB8] text-xs">{checkpoint.description}</p>
                      <div className="mt-3 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent rounded-full"
                          style={{ width: checkpoint.score }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-accent/10 rounded-xl border border-accent/20">
                  <div className="flex items-center gap-2 text-accent">
                    <AlertCircle className="w-4 h-4" />
                    <span className="font-medium text-sm">Quality Threshold: {selectedBounty.qualityThreshold}%</span>
                  </div>
                  <p className="text-[#A7ACB8] text-xs mt-1">
                    Submissions must score above this threshold to proceed to human review.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Escrow & CTA */}
            <div className="space-y-6">
              {/* Prize Card */}
              <div className="glass rounded-2xl p-6 text-center">
                <p className="text-[#A7ACB8] text-sm uppercase tracking-wider mb-2">Prize Pool</p>
                <div className="text-4xl font-bold text-accent font-mono mb-2">
                  {selectedBounty.prize.toLocaleString()} {selectedBounty.prizeToken}
                </div>
                <div className="locked-badge justify-center mx-auto">
                  <Lock className="w-3.5 h-3.5" />
                  Locked in Escrow
                </div>
              </div>

              {/* Escrow Status */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent" />
                  Escrow Status
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7ACB8] text-sm">Status</span>
                    <span className="text-accent text-sm font-medium flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      Funded
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7ACB8] text-sm">Amount</span>
                    <span className="font-mono text-sm">{selectedBounty.prize.toLocaleString()} MNT</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7ACB8] text-sm">Token</span>
                    <span className="font-mono text-sm">{selectedBounty.prizeToken}</span>
                  </div>
                  <div className="h-px bg-white/10 my-4" />
                  <p className="text-[#A7ACB8] text-xs">
                    Funds are locked in a smart contract and will be released upon approval.
                  </p>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="glass rounded-2xl p-6">
                {wallet.connected ? (
                  <>
                    <Button 
                      onClick={handleSubmit}
                      className="btn-primary w-full text-lg py-4"
                    >
                      Submit Work
                    </Button>
                    <p className="text-[#A7ACB8] text-xs text-center mt-3">
                      Your submission will be evaluated by AI before human review.
                    </p>
                  </>
                ) : (
                  <>
                    <Button 
                      onClick={() => useStore.getState().connectWallet()}
                      className="btn-primary w-full text-lg py-4 gap-2"
                    >
                      <Wallet className="w-5 h-5" />
                      Connect Wallet to Submit
                    </Button>
                    <p className="text-[#A7ACB8] text-xs text-center mt-3">
                      Connect your wallet to view submission requirements and submit work.
                    </p>
                  </>
                )}
              </div>

              {/* Sponsor Info */}
              <div className="glass rounded-2xl p-6">
                <p className="text-[#A7ACB8] text-sm uppercase tracking-wider mb-3">Sponsored by</p>
                <div className="flex items-center gap-3">
                  <img 
                    src={selectedBounty.sponsor.logo} 
                    alt={selectedBounty.sponsor.name}
                    className="w-12 h-12 rounded-xl"
                  />
                  <div>
                    <p className="font-medium">{selectedBounty.sponsor.name}</p>
                    <p className="text-[#A7ACB8] text-xs">Verified Sponsor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
