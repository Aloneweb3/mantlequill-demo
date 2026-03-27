import { useStore } from '@/store';
import { Twitter, MessageCircle, FileText, Github } from 'lucide-react';

export function Footer() {
  const { setView } = useStore();

  const footerLinks = {
    product: [
      { label: 'Bounties', view: 'bounties' },
      { label: 'Submit', view: 'bounties' },
      { label: 'Reputation', view: 'writer-profile' },
      { label: 'Dashboard', view: 'project-dashboard' },
    ],
    support: [
      { label: 'Guidelines', view: 'landing' },
      { label: 'FAQ', view: 'landing' },
      { label: 'Contact', view: 'landing' },
    ],
    connect: [
      { label: 'Twitter', icon: Twitter, href: '#' },
      { label: 'Discord', icon: MessageCircle, href: '#' },
      { label: 'Mirror', icon: FileText, href: '#' },
      { label: 'GitHub', icon: Github, href: '#' },
    ],
  };

  return (
    <footer className="bg-[#0B0B0D] border-t border-white/5">
      <div className="w-full px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <button 
              onClick={() => setView('landing')}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-[#0B0B0D] font-bold text-sm">MQ</span>
              </div>
              <span className="font-bold text-lg">MantleQuill</span>
            </button>
            <p className="text-[#A7ACB8] text-sm leading-relaxed">
              The content bounty platform for the Mantle ecosystem. Write, publish, earn.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => setView(link.view as any)}
                    className="text-[#A7ACB8] hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => setView(link.view as any)}
                    className="text-[#A7ACB8] hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-3">
              {footerLinks.connect.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-[#A7ACB8] hover:text-accent hover:border-accent/30 transition-all"
                  title={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#A7ACB8] text-sm">
            © 2026 MantleQuill. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-[#A7ACB8] hover:text-white text-sm transition-colors">
              Privacy Policy
            </button>
            <button className="text-[#A7ACB8] hover:text-white text-sm transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
