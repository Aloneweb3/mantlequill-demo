import { useState } from 'react';
import { useStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  ArrowLeft, 
  Sparkles, 
  CheckCircle, 
  XCircle, 
  Loader2,
  Send,
  Lock,
  AlertTriangle
} from 'lucide-react';

interface EvaluationResult {
  originality: number;
  alignment: number;
  quality: number;
  overall: number;
}

export function SubmitPage() {
  const { selectedBounty, setView, submitWork } = useStore();
  const [content, setContent] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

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

  const handleEvaluate = async () => {
    if (!content.trim()) return;
    
    setIsEvaluating(true);
    
    // Simulate 3 second evaluation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate random scores around 70-95 range
    const originality = Math.floor(Math.random() * 25) + 70;
    const alignment = Math.floor(Math.random() * 25) + 70;
    const quality = Math.floor(Math.random() * 25) + 70;
    const overall = Math.round((originality + alignment + quality) / 3);
    
    setEvaluationResult({ originality, alignment, quality, overall });
    setShowResults(true);
    setIsEvaluating(false);
  };

  const handleSubmit = () => {
    if (!evaluationResult) return;
    
    submitWork(selectedBounty.id, content);
    setHasSubmitted(true);
  };

  const passed = evaluationResult && evaluationResult.overall >= selectedBounty.qualityThreshold;

  if (hasSubmitted) {
    return (
      <div className="min-h-screen bg-[#0B0B0D] pt-24 pb-12">
        <div className="w-full px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="glass rounded-2xl p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Submission Successful!</h2>
              <p className="text-[#A7ACB8] mb-6">
                Your work has been submitted to the escrow system and is awaiting human review.
              </p>
              <div className="glass rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#A7ACB8] text-sm">Bounty</span>
                  <span className="font-medium">{selectedBounty.title}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#A7ACB8] text-sm">AI Score</span>
                  <span className="font-mono text-accent">{evaluationResult?.overall}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A7ACB8] text-sm">Status</span>
                  <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full border border-yellow-500/30">
                    Pending Review
                  </span>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => setView('writer-profile')} className="btn-primary">
                  View My Submissions
                </Button>
                <Button onClick={() => setView('bounties')} variant="outline" className="btn-outline">
                  Browse More Bounties
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0D] pt-24 pb-12">
      <div className="w-full px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setView('bounty-detail')}
            className="flex items-center gap-2 text-[#A7ACB8] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Bounty
          </button>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Submit Work</h1>
            <p className="text-[#A7ACB8]">{selectedBounty.title}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Input */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass rounded-2xl p-6">
                <label className="block text-sm font-medium mb-3">
                  Your Content
                </label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Paste your article, thread, or content here..."
                  className="min-h-[300px] bg-white/5 border-white/10 text-white placeholder:text-[#A7ACB8] resize-none"
                  disabled={isEvaluating || showResults}
                />
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[#A7ACB8] text-xs">
                    {content.length} characters
                  </span>
                  {!showResults && (
                    <Button
                      onClick={handleEvaluate}
                      disabled={!content.trim() || isEvaluating}
                      className="btn-primary gap-2"
                    >
                      {isEvaluating ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Evaluating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          Evaluate with AI
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>

              {/* Evaluation Loading */}
              {isEvaluating && (
                <div className="glass rounded-2xl p-8 text-center">
                  <div className="relative w-20 h-20 mx-auto mb-6">
                    <div className="absolute inset-0 rounded-full border-4 border-accent/20" />
                    <div className="absolute inset-0 rounded-full border-4 border-accent border-t-transparent animate-spin" />
                    <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">AI Evaluation in Progress</h3>
                  <p className="text-[#A7ACB8]">
                    Analyzing originality, alignment, and quality...
                  </p>
                </div>
              )}

              {/* Evaluation Results */}
              {showResults && evaluationResult && (
                <div className="glass rounded-2xl p-6 animate-fade-in">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-accent" />
                      AI Evaluation Results
                    </h3>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium border ${
                      passed 
                        ? 'bg-accent/20 text-accent border-accent/30' 
                        : 'bg-red-500/20 text-red-400 border-red-500/30'
                    }`}>
                      {passed ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          Passed
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <XCircle className="w-4 h-4" />
                          Below Threshold
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Overall Score */}
                    <div className="text-center p-6 bg-white/5 rounded-xl">
                      <p className="text-[#A7ACB8] text-sm mb-2">Overall Score</p>
                      <div className={`text-5xl font-bold font-mono ${
                        passed ? 'text-accent' : 'text-red-400'
                      }`}>
                        {evaluationResult.overall}%
                      </div>
                      <p className="text-[#A7ACB8] text-xs mt-2">
                        Threshold: {selectedBounty.qualityThreshold}%
                      </p>
                    </div>

                    {/* Individual Scores */}
                    <div className="space-y-4">
                      {[
                        { label: 'Originality', score: evaluationResult.originality },
                        { label: 'Alignment', score: evaluationResult.alignment },
                        { label: 'Quality', score: evaluationResult.quality },
                      ].map((item) => (
                        <div key={item.label}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm">{item.label}</span>
                            <span className="font-mono text-sm">{item.score}%</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-accent rounded-full progress-bar-fill"
                              style={{ width: `${item.score}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      {passed ? (
                        <Button
                          onClick={handleSubmit}
                          className="btn-primary flex-1 gap-2"
                        >
                          <Send className="w-4 h-4" />
                          Submit to Escrow
                        </Button>
                      ) : (
                        <div className="flex-1">
                          <div className="flex items-center gap-2 text-red-400 text-sm mb-3">
                            <AlertTriangle className="w-4 h-4" />
                            Your submission doesn't meet the quality threshold
                          </div>
                          <Button
                            onClick={() => {
                              setShowResults(false);
                              setEvaluationResult(null);
                            }}
                            variant="outline"
                            className="btn-outline w-full"
                          >
                            Revise and Retry
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Info */}
            <div className="space-y-6">
              {/* Prize Info */}
              <div className="glass rounded-2xl p-6">
                <p className="text-[#A7ACB8] text-sm uppercase tracking-wider mb-2">Prize</p>
                <div className="text-3xl font-bold text-accent font-mono">
                  {selectedBounty.prize.toLocaleString()} {selectedBounty.prizeToken}
                </div>
                <div className="locked-badge mt-3">
                  <Lock className="w-3.5 h-3.5" />
                  Locked in Escrow
                </div>
              </div>

              {/* Quality Threshold */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-4">Quality Threshold</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#A7ACB8] text-sm">Required Score</span>
                  <span className="font-mono text-accent">{selectedBounty.qualityThreshold}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent rounded-full"
                    style={{ width: `${selectedBounty.qualityThreshold}%` }}
                  />
                </div>
                <p className="text-[#A7ACB8] text-xs mt-3">
                  Submissions must score above this threshold to proceed to human review.
                </p>
              </div>

              {/* Tips */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-semibold mb-4">Tips for Success</h3>
                <ul className="space-y-3 text-sm text-[#A7ACB8]">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    Follow all requirements listed in the brief
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    Include original insights and analysis
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    Cite sources and provide data
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    Proofread for clarity and grammar
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
