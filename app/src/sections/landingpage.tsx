import { useEffect, useRef } from 'react';
import { useStore } from '@/store';
import { Sunburst } from '@/components/Sunburst';
import { BountyCard } from '@/components/BountyCard';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Award, Users, FileText, Zap, Shield } from 'lucide-react';
import gsap from 'gsap';

export function LandingPage() {
  const { setView, bounties, writers, connectWallet, wallet } = useStore();
  const heroRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance animation
      gsap.fromTo('.hero-title-left', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' }
      );
      gsap.fromTo('.hero-title-right', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power3.out' }
      );
      gsap.fromTo('.hero-body', 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.5, stagger: 0.1, ease: 'power3.out' }
      );
      gsap.fromTo('.hero-cta', 
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, delay: 0.7, stagger: 0.1, ease: 'back.out(1.7)' }
      );
      gsap.fromTo(dividerRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 0.6, delay: 0.4, ease: 'power3.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const topBounties = bounties.slice(0, 3);
  const topWriters = writers.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0B0B0D]">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        <Sunburst opacity={0.12} />
        
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-radial-gradient pointer-events-none" 
          style={{ background: 'radial-gradient(ellipse at center, transparent 0%, rgba(11,11,13,0.5) 100%)' }} 
        />

        <div className="relative z-10 w-full px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center min-h-[70vh]">
            {/* Left Panel - Writers */}
            <div ref={leftPanelRef} className="lg:pr-12 lg:border-r border-white/10">
              <h1 className="hero-title-left text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight uppercase">
                Write
              </h1>
              <p className="hero-body text-[#A7ACB8] text-lg md:text-xl mt-6 max-w-md leading-relaxed">
                Publish explainers, threads, and research. Get paid in MNT when your work is approved.
              </p>
              <div className="hero-cta mt-8">
                <Button 
                  onClick={() => setView('bounties')}
                  className="btn-primary gap-2 text-lg px-8 py-4"
                >
                  Browse Bounties
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
              <p className="hero-body text-[#A7ACB8] text-sm mt-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-accent" />
                Reputation follows you across platforms
              </p>
            </div>

            {/* Divider (visible on lg) */}
            <div 
              ref={dividerRef}
              className="hidden lg:block absolute left-1/2 top-1/4 bottom-1/4 w-px bg-white/10 origin-center"
            />

            {/* Right Panel - Projects */}
            <div ref={rightPanelRef} className="lg:pl-12 lg:text-right">
              <h1 className="hero-title-right text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight uppercase">
                Fund
              </h1>
              <p className="hero-body text-[#A7ACB8] text-lg md:text-xl mt-6 max-w-md lg:ml-auto leading-relaxed">
                Set requirements, lock payment in escrow, and receive publish-ready content.
              </p>
              <div className="hero-cta mt-8">
                <Button 
                  onClick={() => setView('post-bounty')}
                  variant="outline"
                  className="btn-outline gap-2 text-lg px-8 py-4"
                >
                  Post a Bounty
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
              <p className="hero-body text-[#A7ACB8] text-sm mt-4 flex items-center gap-2 lg:justify-end">
                <Shield className="w-4 h-4 text-accent" />
                AI-assisted review + human final say
              </p>
            </div>
          </div>

          {/* Bottom microcopy */}
          <div className="text-center mt-12 lg:mt-0">
            <p className="text-[#A7ACB8] text-sm">Built for the Mantle ecosystem</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-24 overflow-hidden">
        <Sunburst opacity={0.08} />
        
        <div className="relative z-10 w-full px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
              How It Works
            </h2>
            <p className="text-[#A7ACB8] text-lg max-w-xl mb-12">
              A lightweight pipeline from brief to payout—designed for speed and quality.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  title: 'Pick a Bounty',
                  description: 'Choose a topic, check the requirements, and claim your slot.',
                  icon: FileText,
                },
                {
                  step: '02',
                  title: 'Submit Content',
                  description: 'Publish on your channel. We verify ownership, originality, and alignment.',
                  icon: Zap,
                },
                {
                  step: '03',
                  title: 'Get Paid',
                  description: 'Approved submissions release MNT from escrow—fast, on-chain, no delays.',
                  icon: Award,
                },
              ].map((item, index) => (
                <div key={index} className="glass rounded-2xl p-8 hover-lift">
                  <span className="mono text-accent text-sm font-medium">{item.step}</span>
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mt-4 mb-6">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-[#A7ACB8] text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Bounties Preview */}
      <section className="relative py-24">
        <div className="w-full px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">Live Bounties</h2>
                <p className="text-[#A7ACB8] mt-2">Claim a brief, publish, and get paid</p>
              </div>
              <Button 
                onClick={() => setView('bounties')}
                variant="outline"
                className="btn-outline hidden sm:flex"
              >
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topBounties.map((bounty) => (
                <BountyCard key={bounty.id} bounty={bounty} />
              ))}
            </div>

            <div className="mt-6 sm:hidden">
              <Button 
                onClick={() => setView('bounties')}
                variant="outline"
                className="btn-outline w-full"
              >
                View All Bounties
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="relative py-24 bg-[#111114]/50">
        <div className="w-full px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">Top Writers</h2>
                <p className="text-[#A7ACB8] mt-2">Reputation leaders this month</p>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <TrendingUp className="w-5 h-5" />
                <span className="font-mono text-sm">Live</span>
              </div>
            </div>

            <div className="glass rounded-2xl overflow-hidden">
              <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 text-[#A7ACB8] text-sm uppercase tracking-wider">
                <div className="col-span-1">#</div>
                <div className="col-span-5">Writer</div>
                <div className="col-span-3 text-right">Reputation</div>
                <div className="col-span-3 text-right">Submissions</div>
              </div>
              
              {topWriters.map((writer, index) => (
                <div 
                  key={writer.id}
                  onClick={() => setView('writer-profile')}
                  className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer items-center"
                >
                  <div className="col-span-1 font-mono text-accent">{index + 1}</div>
                  <div className="col-span-5 flex items-center gap-3">
                    <img 
                      src={writer.avatar} 
                      alt={writer.name}
                      className="w-10 h-10 rounded-lg"
                    />
                    <div>
                      <p className="font-medium">{writer.name}</p>
                      <p className="text-[#A7ACB8] text-xs">{writer.level}</p>
                    </div>
                  </div>
                  <div className="col-span-3 text-right">
                    <span className="font-mono text-accent">{writer.reputationScore.toLocaleString()} XP</span>
                  </div>
                  <div className="col-span-3 text-right text-[#A7ACB8]">
                    {writer.submissions.length} submitted
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <Sunburst opacity={0.15} />
        
        <div className="relative z-10 w-full px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6">
              Ready to Earn?
            </h2>
            <p className="text-[#A7ACB8] text-lg mb-8 max-w-xl mx-auto">
              Join the content layer of the Mantle ecosystem. Write what matters. Get paid what you're worth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!wallet.connected ? (
                <Button 
                  onClick={connectWallet}
                  className="btn-primary gap-2 text-lg px-8 py-4"
                >
                  <Users className="w-5 h-5" />
                  Connect Wallet
                </Button>
              ) : (
                <Button 
                  onClick={() => setView('bounties')}
                  className="btn-primary gap-2 text-lg px-8 py-4"
                >
                  Browse Bounties
                  <ArrowRight className="w-5 h-5" />
                </Button>
              )}
              <Button 
                onClick={() => setView('post-bounty')}
                variant="outline"
                className="btn-outline gap-2 text-lg px-8 py-4"
              >
                Post a Bounty
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
