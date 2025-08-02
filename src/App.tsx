import { useState } from 'react';
import { useKV } from '@github/spark/hooks';
import { Dashboard } from './components/Dashboard';
import { SponsorForm } from './components/SponsorForm';
import { MemberForm } from './components/MemberForm';
import { Claim, AppView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [claims, setClaims] = useKV<Claim[]>('disability-claims', []);
  const [selectedClaimId, setSelectedClaimId] = useState<string>('');

  const handleSponsorSubmit = (claim: Claim) => {
    setClaims(currentClaims => [...currentClaims, claim]);
    setCurrentView('dashboard');
  };

  const handleMemberAccess = (claimId: string) => {
    setSelectedClaimId(claimId);
    setCurrentView('member-form');
  };

  const handleMemberSubmit = (memberData: any) => {
    setClaims(currentClaims =>
      currentClaims.map(claim =>
        claim.id === selectedClaimId
          ? { ...claim, member: memberData, status: 'completed' as const }
          : claim
      )
    );
    setCurrentView('dashboard');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'sponsor-form':
        return (
          <SponsorForm 
            onSubmit={handleSponsorSubmit}
            onCancel={() => setCurrentView('dashboard')}
          />
        );
      case 'member-form':
        return (
          <MemberForm
            claimId={selectedClaimId}
            claims={claims}
            onSubmit={handleMemberSubmit}
            onCancel={() => setCurrentView('dashboard')}
          />
        );
      default:
        return (
          <Dashboard
            claims={claims}
            onStartNewClaim={() => setCurrentView('sponsor-form')}
            onMemberAccess={handleMemberAccess}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentView()}
    </div>
  );
}

export default App;