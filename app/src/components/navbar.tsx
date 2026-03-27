import { useStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Wallet, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { wallet, connectWallet, disconnectWallet, setView, currentView } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Bounties', view: 'bounties' as const },
    { label: 'Submit', view: 'bounties' as const },
    { label: 'Reputation', view: 'writer-profile' as const },
    { label: 'Dashboard', view: 'project-dashboard' as const },
  ];

  const handleNavClick = (view: typeof currentView) => {
    setView(view);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="w-full px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('landing')}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-[#0B0B0D] font-bold text-sm">MQ</span>
            </div>
            <span className="font-bold text-lg tracking-tight group-hover:text-accent transition-colors">
              MantleQuill
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.view)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  currentView === item.view
                    ? 'text-accent bg-accent/10'
                    : 'text-[#A7ACB8] hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Wallet Button */}
          <div className="flex items-center gap-3">
            {wallet.connected ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 glass rounded-lg">
                  <span className="text-accent font-mono text-sm">{wallet.balance.toFixed(2)} MNT</span>
                </div>
                <Button
                  variant="outline"
                  onClick={disconnectWallet}
                  className="border-accent/30 text-accent hover:bg-accent/10 gap-2"
                >
                  <Wallet className="w-4 h-4" />
                  <span className="font-mono text-sm">{wallet.address}</span>
                  <ChevronDown className="w-3 h-3" />
                </Button>
              </div>
            ) : (
              <Button
                onClick={connectWallet}
                className="btn-primary gap-2"
              >
                <Wallet className="w-4 h-4" />
                Connect Wallet
              </Button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#A7ACB8] hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-strong border-t border-white/5">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.view)}
                className={`w-full px-4 py-3 text-left text-sm font-medium rounded-lg transition-all ${
                  currentView === item.view
                    ? 'text-accent bg-accent/10'
                    : 'text-[#A7ACB8] hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
