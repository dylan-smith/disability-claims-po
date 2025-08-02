export interface SponsorData {
  id: string;
  sponsorName: string;
  sponsorEmail: string;
  sponsorPhone: string;
  organization: string;
  memberFirstName: string;
  memberLastName: string;
  memberDateOfBirth: string;
  memberSSN: string;
  claimType: 'medical' | 'disability' | 'injury' | 'other';
  incidentDate: string;
  briefDescription: string;
  createdAt: string;
}

export interface MemberData {
  claimId: string;
  memberAddress: string;
  memberCity: string;
  memberState: string;
  memberZip: string;
  memberPhone: string;
  memberEmail: string;
  employmentStatus: 'employed' | 'unemployed' | 'retired' | 'student' | 'disabled';
  employer?: string;
  jobTitle?: string;
  medicalProvider: string;
  medicalProviderPhone: string;
  detailedDescription: string;
  currentSymptoms: string;
  limitations: string;
  previousTreatment: string;
  submittedAt: string;
}

export interface Claim {
  id: string;
  sponsor: SponsorData;
  member?: MemberData;
  status: 'pending-member' | 'completed' | 'processing';
  accessCode: string;
  createdAt: string;
}

export type AppView = 'dashboard' | 'sponsor-form' | 'member-form';