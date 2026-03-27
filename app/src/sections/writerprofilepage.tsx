import { useStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Award, 
  TrendingUp, 
  FileText, 
  CheckCircle, 
  Clock, 
  Wallet,
  ExternalLink,
  Twitter,
  FileText as FileIcon,
  BookOpen,
  Zap
} from 'lucide-react';

const statusConfig = {
  pending: { label: 'Pending', class: 'status-pending', icon: Clock },
  evaluating: { label: 'Evaluating', class: 'status-pending', icon: Zap },
  approved: { label: 'Approved', class: 'status-approved', icon: CheckCircle },
  rejected: { label: 'Rejected', class: 'status-rejected', icon: ArrowLeft },
  paid: { label: 'Paid', class: 'status-paid', icon: Wallet },
};

export function WriterProfilePage() {
  const { currentWriter, setView } = useStore();

  if (!currentWriter) {
    return (
      <div className="min-h-screen bg-[#0B0B0D] pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#A7ACB8]">No writer profile found</p>
          <Button onClick={() => setView('landing')} className="btn-primary mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const totalSubmissions = currentWriter.submissions.length;
  const approvedSubmissions = currentWriter.submissions.filter(s => s.status === 'approved' || s.status === 'paid').length;
  const paidSubmissions = currentWriter.submissions.filter(s => s.status === 'paid').length;
  const pendingSubmissions = currentWriter.submissions.filter(s => s.status === 'pending' || s.status === 'evaluating').length;

  const getNextLevelXp = () => {
    const levels: Record<string, number> = {
      'Beginner': 500,
      'Intermediate': 1000,
      'Advanced': 2000,
      'Expert': 5000,
    };
    return levels[currentWriter.level] || 5000;
  };

  const xpProgress = (currentWriter.xp / getNextLevelXp()) * 100;

  return (
    <div className="min-h-screen bg-[#0B0B0D] pt-24 pb-12">
      <div className="w-full px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setView('landing')}
            className="flex items-center gap-2 text-[#A7ACB8] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {/* Profile Header */}
          <div className="glass rounded-2xl p-6 md:p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <img 
                src={currentWriter.avatar} 
                alt={currentWriter.name}
                className="w-24 h-24 rounded-2xl"
              />
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold">{currentWriter.name}</h1>
                  <Badge className="bg-accent/20 text-accent border-accent/30 w-fit">
                    {currentWriter.level}
                  </Badge>
                </div>
                <p className="text-[#A7ACB8] mb-4">Content Creator & Researcher</p>
                
                {/* XP Bar */}
                <div className="max-w-md">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-[#A7ACB8]">XP Progress</span>
                    <span className="font-mono text-accent">{currentWriter.xp.toLocaleString()} / {getNextLevelXp().toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${xpProgress}%` }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Reputation Score */}
              <div className="glass rounded-xl p-4 text-center min-w-[140px]">
                <div className="flex items-center justify-center gap-2 text-[#A7ACB8] text-sm mb-1">
                  <Award className="w-4 h-4" />
                  Reputation
                </div>
                <div className="text-3xl font-bold text-accent font-mono">
                  {currentWriter.reputationScore.toLocaleString()}
                </div>
                <div className="text-[#A7ACB8] text-xs">XP</div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Submissions', value: totalSubmissions, icon: FileText },
              { label: 'Approved', value: approvedSubmissions, icon: CheckCircle },
              { label: 'Paid', value: paidSubmissions, icon: Wallet },
              { label: 'Pending', value: pendingSubmissions, icon: Clock },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4">
                <div className="flex items-center gap-2 text-[#A7ACB8] text-sm mb-2">
                  <stat.icon className="w-4 h-4" />
                  {stat.label}
                </div>
                <div className="text-2xl font-bold font-mono">{stat.value}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Category Breakdown & Submissions */}
            <div className="lg:col-span-2 space-y-8">
              {/* Category Breakdown */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  Category Breakdown
                </h2>
                <div className="space-y-4">
                  {currentWriter.categoryBreakdown.map((cat) => (
                    <div key={cat.category} className="flex items-center gap-4">
                      <span className="w-24 text-sm">{cat.category}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-xs text-[#A7ACB8] mb-1">
                          <span>{cat.approved} approved</span>
                          <span>{cat.submissions} total</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-accent rounded-full"
                            style={{ width: `${(cat.approved / cat.submissions) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submission History */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent" />
                  Submission History
                </h2>
                
                {currentWriter.submissions.length > 0 ? (
                  <div className="space-y-4">
                    {currentWriter.submissions.map((submission) => {
                      const status = statusConfig[submission.status];
                      return (
                        <div 
                          key={submission.id} 
                          className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="font-medium mb-1">{submission.bountyTitle}</h3>
                              <p className="text-[#A7ACB8] text-xs">
                                Submitted {new Date(submission.submittedAt).toLocaleDateString()}
                              </p>
                              {submission.aiScores && (
                                <div className="flex items-center gap-4 mt-2 text-xs">
                                  <span className="text-[#A7ACB8]">
                                    AI Score: <span className="text-accent font-mono">{submission.aiScores.overall}%</span>
                                  </span>
                                </div>
                              )}
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${status.class}`}>
                              <status.icon className="w-3 h-3" />
                              {status.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-[#A7ACB8] mx-auto mb-3" />
                    <p className="text-[#A7ACB8]">No submissions yet</p>
                    <Button 
                      onClick={() => setView('bounties')} 
                      className="btn-primary mt-4"
                    >
                      Browse Bounties
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Portable Reputation */}
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <ExternalLink className="w-5 h-5 text-accent" />
                  Portable Reputation
                </h2>
                <p className="text-[#A7ACB8] text-sm mb-6">
                  Your reputation score is portable across platforms. Connect your accounts to import and export reputation.
                </p>
                
                <div className="space-y-4">
                  {currentWriter.connectedPlatforms.map((platform) => (
                    <div 
                      key={platform.name}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        {platform.name === 'Twitter' && <Twitter className="w-5 h-5 text-[#1DA1F2]" />}
                        {platform.name === 'Mirror' && <FileIcon className="w-5 h-5 text-accent" />}
                        {platform.name === 'Medium' && <BookOpen className="w-5 h-5 text-white" />}
                        <span className="font-medium">{platform.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        {platform.connected ? (
                          <>
                            <span className="text-accent text-sm font-mono">
                              {platform.reputation?.toLocaleString()}
                            </span>
                            <Badge className="bg-accent/20 text-accent border-accent/30">
                              Connected
                            </Badge>
                          </>
                        ) : (
                          <Button variant="outline" size="sm" className="btn-outline text-xs">
                            Connect
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button 
                    onClick={() => setView('bounties')}
                    className="w-full btn-primary"
                  >
                    Find Bounties
                  </Button>
                  <Button 
                    onClick={() => setView('project-dashboard')}
                    variant="outline"
                    className="w-full btn-outline"
                  >
                    Project Dashboard
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
