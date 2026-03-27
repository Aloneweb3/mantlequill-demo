import { useStore } from '@/store';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { LandingPage } from '@/sections/LandingPage';
import { BountiesPage } from '@/sections/BountiesPage';
import { BountyDetailPage } from '@/sections/BountyDetailPage';
import { SubmitPage } from '@/sections/SubmitPage';
import { WriterProfilePage } from '@/sections/WriterProfilePage';
import { ProjectDashboardPage } from '@/sections/ProjectDashboardPage';
import { PostBountyPage } from '@/sections/PostBountyPage';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const { currentView } = useStore();

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;
      case 'bounties':
        return <BountiesPage />;
      case 'bounty-detail':
        return <BountyDetailPage />;
      case 'submit':
        return <SubmitPage />;
      case 'writer-profile':
        return <WriterProfilePage />;
      case 'project-dashboard':
        return <ProjectDashboardPage />;
      case 'post-bounty':
        return <PostBountyPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F4F6FA]">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <main className="relative">
        {renderView()}
      </main>
      
      {/* Footer - only show on non-landing pages */}
      {currentView !== 'landing' && <Footer />}
      
      {/* Toast notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(17, 17, 20, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#F4F6FA',
          },
        }}
      />
    </div>
  );
}

export default App;
