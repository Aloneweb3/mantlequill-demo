import { useState } from 'react';
import { useStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Plus, 
  X, 
  Lock, 
  CheckCircle, 
  Wallet,
  AlertCircle,
  Loader2,
  ArrowRight
} from 'lucide-react';

const categories = ['DeFi', 'Infrastructure', 'Gaming', 'Research', 'Community'];

export function PostBountyPage() {
  const { setView, wallet, postBounty, currentProject } = useStore();
  const [step, setStep] = useState<'form' | 'confirm' | 'success'>('form');
  const [isLocking, setIsLocking] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [prize, setPrize] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('DeFi');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [requirements, setRequirements] = useState<string[]>(['']);
  const [maxSubmissions, setMaxSubmissions] = useState(20);
  const [qualityThreshold, setQualityThreshold] = useState(70);
  const [deadline, setDeadline] = useState('');

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const addRequirement = () => {
    setRequirements([...requirements, '']);
  };

  const updateRequirement = (index: number, value: string) => {
    const newRequirements = [...requirements];
    newRequirements[index] = value;
    setRequirements(newRequirements);
  };

  const removeRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!title || !description || !prize || !deadline) return;
    setStep('confirm');
  };

  const handleLockEscrow = async () => {
    setIsLocking(true);
    
    // Simulate escrow locking
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    postBounty({
      title,
      description,
      prize: parseFloat(prize),
      prizeToken: 'MNT',
      deadline: new Date(deadline).toISOString(),
      maxSubmissions,
      sponsor: {
        name: currentProject?.name || 'Anonymous',
        logo: currentProject?.logo || 'https://placehold.co/40x40/00F0A8/0B0B0D?text=P',
      },
      category: selectedCategory,
      tags,
      requirements: requirements.filter(r => r.trim()),
      qualityThreshold,
    });
    
    setIsLocking(false);
    setStep('success');
  };

  const isFormValid = title && description && prize && deadline && parseFloat(prize) > 0;

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-[#0B0B0D] pt-24 pb-12">
        <div className="w-full px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="glass rounded-2xl p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Bounty Posted!</h2>
              <p className="text-[#A7ACB8] mb-6">
                Your bounty has been posted and the prize is locked in escrow.
              </p>
              <div className="glass rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#A7ACB8] text-sm">Title</span>
                  <span className="font-medium">{title}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#A7ACB8] text-sm">Prize</span>
                  <span className="font-mono text-accent">{parseFloat(prize).toLocaleString()} MNT</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A7ACB8] text-sm">Status</span>
                  <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full border border-accent/30 flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Locked
                  </span>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => setView('project-dashboard')} className="btn-primary">
                  View Dashboard
                </Button>
                <Button onClick={() => setView('bounties')} variant="outline" className="btn-outline">
                  View Bounty
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'confirm') {
    return (
      <div className="min-h-screen bg-[#0B0B0D] pt-24 pb-12">
        <div className="w-full px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Back Button */}
            <button
              onClick={() => setStep('form')}
              className="flex items-center gap-2 text-[#A7ACB8] hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Form
            </button>

            <div className="glass rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-2">Lock in Escrow</h2>
              <p className="text-[#A7ACB8] mb-8">
                Review your bounty details and lock the prize in escrow.
              </p>

              {/* Summary */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-[#A7ACB8]">Bounty Title</span>
                  <span className="font-medium">{title}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-[#A7ACB8]">Prize Amount</span>
                  <span className="font-mono text-accent">{parseFloat(prize).toLocaleString()} MNT</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-[#A7ACB8]">Quality Threshold</span>
                  <span className="font-mono">{qualityThreshold}%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <span className="text-[#A7ACB8]">Max Submissions</span>
                  <span className="font-mono">{maxSubmissions}</span>
                </div>
              </div>

              {/* Escrow Info */}
              <div className="p-4 bg-accent/10 rounded-xl border border-accent/20 mb-8">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-accent mb-1">Escrow Terms</h4>
                    <p className="text-[#A7ACB8] text-sm">
                      The prize amount will be locked in a smart contract. Funds will be released to writers upon approval, or returned to you if no suitable submission is found by the deadline.
                    </p>
                  </div>
                </div>
              </div>

              {/* Wallet Info */}
              {wallet.connected ? (
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl mb-6">
                  <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-accent" />
                    <div>
                      <p className="text-sm">{wallet.address}</p>
                      <p className="text-[#A7ACB8] text-xs">Connected Wallet</p>
                    </div>
                  </div>
                  <span className="font-mono text-accent">{wallet.balance.toFixed(2)} MNT</span>
                </div>
              ) : (
                <div className="p-4 bg-white/5 rounded-xl mb-6 text-center">
                  <p className="text-[#A7ACB8] mb-3">Connect your wallet to lock escrow</p>
                  <Button 
                    onClick={() => useStore.getState().connectWallet()}
                    className="btn-primary gap-2"
                  >
                    <Wallet className="w-4 h-4" />
                    Connect Wallet
                  </Button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  onClick={() => setStep('form')}
                  variant="outline"
                  className="flex-1 btn-outline"
                >
                  Edit
                </Button>
                <Button
                  onClick={handleLockEscrow}
                  disabled={!wallet.connected || isLocking}
                  className="flex-1 btn-primary gap-2"
                >
                  {isLocking ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Locking...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Lock {parseFloat(prize).toLocaleString()} MNT
                    </>
                  )}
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
        <div className="max-w-3xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setView('project-dashboard')}
            className="flex items-center gap-2 text-[#A7ACB8] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Post a Bounty</h1>
            <p className="text-[#A7ACB8]">Create a new content bounty and lock payment in escrow</p>
          </div>

          {/* Form */}
          <div className="glass rounded-2xl p-6 md:p-8 space-y-6">
            {/* Title */}
            <div>
              <Label htmlFor="title" className="text-sm font-medium mb-2 block">
                Bounty Title
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., EigenDA Explained"
                className="bg-white/5 border-white/10 text-white placeholder:text-[#A7ACB8]"
              />
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-sm font-medium mb-2 block">
                Description
              </Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what you're looking for..."
                className="min-h-[120px] bg-white/5 border-white/10 text-white placeholder:text-[#A7ACB8] resize-none"
              />
            </div>

            {/* Prize & Category Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="prize" className="text-sm font-medium mb-2 block">
                  Prize (MNT)
                </Label>
                <Input
                  id="prize"
                  type="number"
                  value={prize}
                  onChange={(e) => setPrize(e.target.value)}
                  placeholder="1000"
                  className="bg-white/5 border-white/10 text-white placeholder:text-[#A7ACB8]"
                />
              </div>
              <div>
                <Label htmlFor="category" className="text-sm font-medium mb-2 block">
                  Category
                </Label>
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-accent outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tags */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Tags</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  placeholder="Add a tag..."
                  className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-[#A7ACB8]"
                />
                <Button onClick={addTag} variant="outline" className="btn-outline px-4">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge 
                    key={tag} 
                    className="bg-accent/20 text-accent border-accent/30 flex items-center gap-1"
                  >
                    {tag}
                    <button onClick={() => removeTag(tag)} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Requirements</Label>
              <div className="space-y-2">
                {requirements.map((req, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={req}
                      onChange={(e) => updateRequirement(index, e.target.value)}
                      placeholder={`Requirement ${index + 1}`}
                      className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-[#A7ACB8]"
                    />
                    {requirements.length > 1 && (
                      <Button 
                        onClick={() => removeRequirement(index)} 
                        variant="outline" 
                        className="px-3 border-red-500/30 text-red-400 hover:bg-red-500/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button 
                onClick={addRequirement} 
                variant="outline" 
                className="btn-outline mt-2 text-sm"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Requirement
              </Button>
            </div>

            {/* Quality Threshold Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium">Quality Threshold</Label>
                <span className="font-mono text-accent">{qualityThreshold}%</span>
              </div>
              <Slider
                value={[qualityThreshold]}
                onValueChange={(value) => setQualityThreshold(value[0])}
                min={50}
                max={95}
                step={5}
                className="py-2"
              />
              <p className="text-[#A7ACB8] text-xs mt-1">
                Submissions must score above this threshold to proceed to human review
              </p>
            </div>

            {/* Max Submissions & Deadline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="maxSubmissions" className="text-sm font-medium mb-2 block">
                  Max Submissions
                </Label>
                <Input
                  id="maxSubmissions"
                  type="number"
                  value={maxSubmissions}
                  onChange={(e) => setMaxSubmissions(parseInt(e.target.value) || 1)}
                  min={1}
                  max={100}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <div>
                <Label htmlFor="deadline" className="text-sm font-medium mb-2 block">
                  Deadline
                </Label>
                <Input
                  id="deadline"
                  type="datetime-local"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              disabled={!isFormValid}
              className="w-full btn-primary text-lg py-4 gap-2"
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
