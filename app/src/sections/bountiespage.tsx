import { useState } from 'react';
import { useStore } from '@/store';
import { BountyCard } from '@/components/BountyCard';
import { Input } from '@/components/ui/input';
import { Search, Grid3X3, List } from 'lucide-react';

const categories = ['All', 'DeFi', 'Infrastructure', 'Gaming', 'Research'];
const sortOptions = ['Newest', 'Highest Prize', 'Ending Soon', 'Most Submissions'];

export function BountiesPage() {
  const { bounties } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredBounties = bounties.filter(bounty => {
    const matchesSearch = bounty.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bounty.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bounty.sponsor.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || bounty.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedBounties = [...filteredBounties].sort((a, b) => {
    switch (sortBy) {
      case 'Highest Prize':
        return b.prize - a.prize;
      case 'Ending Soon':
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      case 'Most Submissions':
        return b.submissionCount - a.submissionCount;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-[#0B0B0D] pt-24 pb-12">
      <div className="w-full px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-2">
              Bounties
            </h1>
            <p className="text-[#A7ACB8]">
              {bounties.length} active opportunities • Earn MNT for quality content
            </p>
          </div>

          {/* Search and Filters */}
          <div className="glass rounded-xl p-4 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A7ACB8]" />
                <Input
                  type="text"
                  placeholder="Search bounties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-[#A7ACB8] focus:border-accent"
                />
              </div>

              {/* Category Pills */}
              <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-accent text-[#0B0B0D]'
                        : 'bg-white/5 text-[#A7ACB8] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sort and View Toggle */}
              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:border-accent outline-none"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>

                <div className="flex bg-white/5 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-all ${
                      viewMode === 'grid' ? 'bg-white/10 text-accent' : 'text-[#A7ACB8]'
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all ${
                      viewMode === 'list' ? 'bg-white/10 text-accent' : 'text-[#A7ACB8]'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-[#A7ACB8] text-sm">
              Showing {sortedBounties.length} {sortedBounties.length === 1 ? 'bounty' : 'bounties'}
            </p>
          </div>

          {/* Bounties Grid/List */}
          {sortedBounties.length > 0 ? (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
            }>
              {sortedBounties.map((bounty) => (
                <BountyCard 
                  key={bounty.id} 
                  bounty={bounty} 
                  variant={viewMode === 'list' ? 'dashboard' : 'default'}
                />
              ))}
            </div>
          ) : (
            <div className="glass rounded-2xl p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-[#A7ACB8]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No bounties found</h3>
              <p className="text-[#A7ACB8]">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
