import { useState } from 'react';
import { useStore } from '@/store';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Wallet, 
  Plus, 
  CheckCircle, 
  XCircle, 
  Loader2,
  FileText,
  Users,
  TrendingUp,
  Lock
} from 'lucide-react';

const statusConfig = {
  pending: { label: 'Pending', class: 'status-pending' },
  evaluating: { label: 'Evaluating', class: 'status-pending' },
  approved: { label: 'Approved', class: 'status-approved' },
  rejected: { label: 'Rejected', class: 'status-rejected' },
  paid: { label: 'Paid', class: 'status-paid' },
};

export function ProjectDashboardPage() {
  const { currentProject, setView, approveSubmission, rejectSubmission } = useStore();
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [showPaymentAnimation, setShowPaymentAnimation] = useState<string | null>(null);

  if (!currentProject) {
    return (
      <div className="min-h-screen bg-[#0B0B0D] pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#A7ACB8]">No project dashboard found</p>
          <Button onClick={() => setView('landing')} className="btn-primary mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const handleApprove = async (submissionId: string) => {
    setProcessingId(submissionId);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setShowPaymentAnimation(submissionId);
    
    // Show payment animation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    approveSubmission(submissionId);
    setProcessingId(null);
    setShowPaymentAnimation(null);
  };

  const handleReject = async (submissionId: string) => {
    setProcessingId(submissionId);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    rejectSubmission(submissionId);
    setProcessingId(null);
  };

  const totalSubmissions = currentProject.submissionsQueue.length;
  const pendingReview = currentProject.submissionsQueue.filter(s => s.status === 'pending').length;
  const totalPaid = currentProject.submissionsQueue.filter(s => s.status === 'paid').length;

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

          {/* Header */}
          <div className="glass rounded-2xl p-6 md:p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img 
                  src={currentProject.logo} 
                  alt={currentProject.name}
                  className="w-16 h-16 rounded-xl"
                />
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold">{currentProject.name}</h1>
                  <p className="text-[#A7ACB8]">Project Dashboard</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="glass rounded-xl p-4 text-center">
                  <div className="flex items-center gap-2 text-[#A7ACB8] text-sm mb-1">
                    <Wallet className="w-4 h-4" />
                    Escrow Balance
                  </div>
                  <div className="text-2xl font-bold text-accent font-mono">
                    {currentProject.escrowBalance.toLocaleString()} MNT
                  </div>
                </div>
                <Button 
                  onClick={() => setView('post-bounty')}
                  className="btn-primary gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Post Bounty
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Posted Bounties', value: currentProject.postedBounties.length, icon: FileText },
              { label: 'Total Submissions', value: totalSubmissions, icon: Users },
              { label: 'Pending Review', value: pendingReview, icon: Loader2 },
              { label: 'Total Paid', value: totalPaid, icon: TrendingUp },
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
            {/* Left Column - Submissions Queue */}
            <div className="lg:col-span-2 space-y-8">
              {/* Submissions Queue */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent" />
                  Submission Queue
                </h2>
                
                {currentProject.submissionsQueue.length > 0 ? (
                  <div className="space-y-4">
                    {currentProject.submissionsQueue.map((submission) => {
                      const status = statusConfig[submission.status];
                      const isProcessing = processingId === submission.id;
                      const showPayment = showPaymentAnimation === submission.id;
                      
                      return (
                        <div 
                          key={submission.id} 
                          className="bg-white/5 rounded-xl p-5"
                        >
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                              <h3 className="font-medium mb-1">{submission.bountyTitle}</h3>
                              <p className="text-[#A7ACB8] text-sm">
                                by {submission.writerName} • {new Date(submission.submittedAt).toLocaleDateString()}
                              </p>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.class}`}>
                              {status.label}
                            </span>
                          </div>

                          {/* AI Scores */}
                          {submission.aiScores && (
                            <div className="grid grid-cols-4 gap-3 mb-4 p-3 bg-white/5 rounded-lg">
                              {[
                                { label: 'Originality', score: submission.aiScores.originality },
                                { label: 'Alignment', score: submission.aiScores.alignment },
                                { label: 'Quality', score: submission.aiScores.quality },
                                { label: 'Overall', score: submission.aiScores.overall },
                              ].map((item) => (
                                <div key={item.label} className="text-center">
                                  <div className="text-accent font-mono font-bold">{item.score}%</div>
                                  <div className="text-[#A7ACB8] text-xs">{item.label}</div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Content Preview */}
                          <p className="text-[#A7ACB8] text-sm line-clamp-2 mb-4">
                            {submission.content}
                          </p>

                          {/* Action Buttons */}
                          {submission.status === 'pending' && (
                            <div className="flex gap-3">
                              {showPayment ? (
                                <div className="flex-1 flex items-center justify-center gap-2 py-3 bg-accent/20 rounded-lg border border-accent/30">
                                  <Lock className="w-4 h-4 text-accent" />
                                  <span className="text-accent font-medium">Releasing Payment...</span>
                                </div>
                              ) : (
                                <>
                                  <Button
                                    onClick={() => handleApprove(submission.id)}
                                    disabled={isProcessing}
                                    className="flex-1 btn-primary gap-2"
                                  >
                                    {isProcessing ? (
                                      <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Processing...
                                      </>
                                    ) : (
                                      <>
                                        <CheckCircle className="w-4 h-4" />
                                        Approve & Pay
                                      </>
                                    )}
                                  </Button>
                                  <Button
                                    onClick={() => handleReject(submission.id)}
                                    disabled={isProcessing}
                                    variant="outline"
                                    className="px-4 border-red-500/30 text-red-400 hover:bg-red-500/10"
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Users className="w-12 h-12 text-[#A7ACB8] mx-auto mb-3" />
                    <p className="text-[#A7ACB8]">No submissions yet</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Posted Bounties */}
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent" />
                  Your Bounties
                </h2>
                
                {currentProject.postedBounties.length > 0 ? (
                  <div className="space-y-4">
                    {currentProject.postedBounties.map((bounty) => (
                      <div 
                        key={bounty.id}
                        className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer"
                        onClick={() => {
                          useStore.getState().selectBounty(bounty);
                          setView('bounty-detail');
                        }}
                      >
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="font-medium text-sm line-clamp-1">{bounty.title}</h3>
                          <span className="text-accent font-mono text-sm">
                            {bounty.prize.toLocaleString()} MNT
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-[#A7ACB8]">
                          <span>{bounty.submissionCount} submissions</span>
                          <span className="flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            Locked
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-[#A7ACB8] text-sm">No bounties posted yet</p>
                  </div>
                )}
                
                <Button 
                  onClick={() => setView('post-bounty')}
                  variant="outline"
                  className="w-full btn-outline mt-4 gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Post New Bounty
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7ACB8] text-sm">Avg AI Score</span>
                    <span className="font-mono text-accent">82.5%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7ACB8] text-sm">Approval Rate</span>
                    <span className="font-mono text-accent">75%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7ACB8] text-sm">Total Spent</span>
                    <span className="font-mono">12,500 MNT</span>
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
