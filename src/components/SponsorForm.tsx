import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, CheckCircle } from '@phosphor-icons/react';
import { SponsorData, Claim } from '../types';

interface SponsorFormProps {
  onSubmit: (claim: Claim) => void;
  onCancel: () => void;
}

export function SponsorForm({ onSubmit, onCancel }: SponsorFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<SponsorData>>({
    sponsorName: '',
    sponsorEmail: '',
    sponsorPhone: '',
    organization: '',
    memberFirstName: '',
    memberLastName: '',
    memberDateOfBirth: '',
    memberSSN: '',
    claimType: undefined,
    incidentDate: '',
    briefDescription: ''
  });

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const updateFormData = (field: keyof SponsorData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateAccessCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const claimId = crypto.randomUUID();
    const now = new Date().toISOString();
    const accessCode = generateAccessCode();

    const sponsorData: SponsorData = {
      id: claimId,
      sponsorName: formData.sponsorName!,
      sponsorEmail: formData.sponsorEmail!,
      sponsorPhone: formData.sponsorPhone!,
      organization: formData.organization!,
      memberFirstName: formData.memberFirstName!,
      memberLastName: formData.memberLastName!,
      memberDateOfBirth: formData.memberDateOfBirth!,
      memberSSN: formData.memberSSN!,
      claimType: formData.claimType!,
      incidentDate: formData.incidentDate!,
      briefDescription: formData.briefDescription!,
      createdAt: now
    };

    const claim: Claim = {
      id: claimId,
      sponsor: sponsorData,
      status: 'pending-member',
      accessCode,
      createdAt: now
    };

    onSubmit(claim);
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.sponsorName && formData.sponsorEmail && formData.sponsorPhone && formData.organization;
      case 2:
        return formData.memberFirstName && formData.memberLastName && formData.memberDateOfBirth && formData.memberSSN;
      case 3:
        return formData.claimType && formData.incidentDate && formData.briefDescription;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="sponsor-name">Sponsor Name *</Label>
              <Input
                id="sponsor-name"
                value={formData.sponsorName || ''}
                onChange={(e) => updateFormData('sponsorName', e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sponsor-email">Email Address *</Label>
              <Input
                id="sponsor-email"
                type="email"
                value={formData.sponsorEmail || ''}
                onChange={(e) => updateFormData('sponsorEmail', e.target.value)}
                placeholder="Enter your email address"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sponsor-phone">Phone Number *</Label>
              <Input
                id="sponsor-phone"
                type="tel"
                value={formData.sponsorPhone || ''}
                onChange={(e) => updateFormData('sponsorPhone', e.target.value)}
                placeholder="Enter your phone number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="organization">Organization *</Label>
              <Input
                id="organization"
                value={formData.organization || ''}
                onChange={(e) => updateFormData('organization', e.target.value)}
                placeholder="Enter your organization name"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="member-first-name">Member First Name *</Label>
                <Input
                  id="member-first-name"
                  value={formData.memberFirstName || ''}
                  onChange={(e) => updateFormData('memberFirstName', e.target.value)}
                  placeholder="First name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="member-last-name">Member Last Name *</Label>
                <Input
                  id="member-last-name"
                  value={formData.memberLastName || ''}
                  onChange={(e) => updateFormData('memberLastName', e.target.value)}
                  placeholder="Last name"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="member-dob">Date of Birth *</Label>
              <Input
                id="member-dob"
                type="date"
                value={formData.memberDateOfBirth || ''}
                onChange={(e) => updateFormData('memberDateOfBirth', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="member-ssn">Social Security Number *</Label>
              <Input
                id="member-ssn"
                value={formData.memberSSN || ''}
                onChange={(e) => updateFormData('memberSSN', e.target.value)}
                placeholder="XXX-XX-XXXX"
                maxLength={11}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Claim Type *</Label>
              <Select value={formData.claimType} onValueChange={(value) => updateFormData('claimType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select claim type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medical">Medical</SelectItem>
                  <SelectItem value="disability">Disability</SelectItem>
                  <SelectItem value="injury">Injury</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="incident-date">Incident Date *</Label>
              <Input
                id="incident-date"
                type="date"
                value={formData.incidentDate || ''}
                onChange={(e) => updateFormData('incidentDate', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brief-description">Brief Description *</Label>
              <Textarea
                id="brief-description"
                value={formData.briefDescription || ''}
                onChange={(e) => updateFormData('briefDescription', e.target.value)}
                placeholder="Provide a brief description of the claim..."
                rows={4}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const stepTitles = [
    'Sponsor Information',
    'Member Identification',
    'Claim Details'
  ];

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <div className="mb-8">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-3xl font-bold text-foreground mb-2">New Disability Claim</h1>
        <p className="text-muted-foreground">Step {currentStep} of {totalSteps}: {stepTitles[currentStep - 1]}</p>
      </div>

      <div className="mb-6">
        <Progress value={progress} className="w-full" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {currentStep < totalSteps ? (
              <>Step {currentStep}: {stepTitles[currentStep - 1]}</>
            ) : (
              <>
                <CheckCircle className="h-5 w-5" />
                {stepTitles[currentStep - 1]}
              </>
            )}
          </CardTitle>
          <CardDescription>
            {currentStep === 1 && "Please provide your contact information as the claim sponsor"}
            {currentStep === 2 && "Enter the member's personal identification details"}
            {currentStep === 3 && "Describe the nature and details of the claim"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {renderStep()}
          
          <div className="flex justify-between mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            {currentStep === totalSteps ? (
              <Button
                onClick={handleSubmit}
                disabled={!isStepValid(currentStep)}
              >
                Submit Claim
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}