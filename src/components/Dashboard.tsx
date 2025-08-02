import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, FileText, User, Search } from '@phosphor-icons/react';
import { Claim } from '../types';

interface DashboardProps {
  claims: Claim[];
  onStartNewClaim: () => void;
  onMemberAccess: (claimId: string) => void;
}

export function Dashboard({ claims, onStartNewClaim, onMemberAccess }: DashboardProps) {
  const [accessCode, setAccessCode] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleMemberAccess = () => {
    const claim = claims.find(c => c.accessCode === accessCode.trim());
    if (claim && claim.status === 'pending-member') {
      onMemberAccess(claim.id);
    } else {
      alert('Invalid access code or claim already completed');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending-member':
        return 'bg-accent text-accent-foreground';
      case 'completed':
        return 'bg-primary text-primary-foreground';
      case 'processing':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const filteredClaims = claims.filter(claim =>
    claim.sponsor.memberFirstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.sponsor.memberLastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.sponsor.sponsorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Disability Claims Entry</h1>
        <p className="text-muted-foreground">Manage disability claims submissions and track their progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Start New Claim
            </CardTitle>
            <CardDescription>
              Begin the claims process by filling out the sponsor information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={onStartNewClaim} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Create New Claim
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Member Access
            </CardTitle>
            <CardDescription>
              Enter your access code to complete your claim
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              placeholder="Enter access code"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
            />
            <Button 
              onClick={handleMemberAccess}
              variant="outline" 
              className="w-full"
              disabled={!accessCode.trim()}
            >
              Access My Claim
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            All Claims ({claims.length})
          </CardTitle>
          <CardDescription>
            View and manage all claims in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search claims by name, sponsor, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {filteredClaims.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {claims.length === 0 ? 'No claims yet. Start by creating a new claim.' : 'No claims match your search.'}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold">
                        {claim.sponsor.memberFirstName} {claim.sponsor.memberLastName}
                      </h3>
                      <Badge className={getStatusColor(claim.status)}>
                        {claim.status === 'pending-member' ? 'Pending Member' : 
                         claim.status === 'completed' ? 'Completed' : 'Processing'}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>Sponsor: {claim.sponsor.sponsorName}</p>
                      <p>Claim Type: {claim.sponsor.claimType}</p>
                      <p>Submitted: {new Date(claim.createdAt).toLocaleDateString()}</p>
                      {claim.status === 'pending-member' && (
                        <p className="text-accent font-medium">Access Code: {claim.accessCode}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    ID: {claim.id.slice(0, 8)}...
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}