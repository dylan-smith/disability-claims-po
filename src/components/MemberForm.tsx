import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, CheckCircle, User } from '@phosphor-icons/react';
import { Claim, MemberData } from '../types';

interface MemberFormProps {
  claimId: string;
  claims: Claim[];
  onSubmit: (memberData: MemberData) => void;
  onCancel: () => void;
}

export function MemberForm({ claimId, claims, onSubmit, onCancel }: MemberFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [claim, setClaim] = useState<Claim | null>(null);
  const [formData, setFormData] = useState<Partial<MemberData>>({
    memberAddress: '',
    memberCity: '',
    memberState: '',
    memberZip: '',
    memberPhone: '',
    memberEmail: '',
    employmentStatus: undefined,
    employer: '',
    jobTitle: '',
    medicalProvider: '',
    medicalProviderPhone: '',
    detailedDescription: '',
    currentSymptoms: '',
    limitations: '',
    previousTreatment: ''
  });

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  useEffect(() => {
    const foundClaim = claims.find(c => c.id === claimId);
    if (foundClaim) {
      setClaim(foundClaim);
    }
  }, [claimId, claims]);

  const updateFormData = (field: keyof MemberData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
    if (!claim) return;

    const memberData: MemberData = {
      claimId: claim.id,
      memberAddress: formData.memberAddress!,
      memberCity: formData.memberCity!,
      memberState: formData.memberState!,
      memberZip: formData.memberZip!,
      memberPhone: formData.memberPhone!,
      memberEmail: formData.memberEmail!,
      employmentStatus: formData.employmentStatus!,
      employer: formData.employer,
      jobTitle: formData.jobTitle,
      medicalProvider: formData.medicalProvider!,
      medicalProviderPhone: formData.medicalProviderPhone!,
      detailedDescription: formData.detailedDescription!,
      currentSymptoms: formData.currentSymptoms!,
      limitations: formData.limitations!,
      previousTreatment: formData.previousTreatment!,
      submittedAt: new Date().toISOString()
    };

    onSubmit(memberData);
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.memberAddress && formData.memberCity && formData.memberState && 
               formData.memberZip && formData.memberPhone && formData.memberEmail;
      case 2:
        return formData.employmentStatus && formData.medicalProvider && formData.medicalProviderPhone;
      case 3:
        return formData.detailedDescription && formData.currentSymptoms && 
               formData.limitations && formData.previousTreatment;
      default:
        return false;
    }
  };

  if (!claim) {
    return (
      <div className="container mx-auto p-6 max-w-2xl">
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">Claim not found or access denied.</p>
            <Button onClick={onCancel} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="member-address">Street Address *</Label>
              <Input
                id="member-address"
                value={formData.memberAddress || ''}
                onChange={(e) => updateFormData('memberAddress', e.target.value)}
                placeholder="Enter your street address"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="member-city">City *</Label>
                <Input
                  id="member-city"
                  value={formData.memberCity || ''}
                  onChange={(e) => updateFormData('memberCity', e.target.value)}
                  placeholder="Enter your city"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="member-state">State *</Label>
                <Input
                  id="member-state"
                  value={formData.memberState || ''}
                  onChange={(e) => updateFormData('memberState', e.target.value)}
                  placeholder="State"
                  maxLength={2}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="member-zip">ZIP Code *</Label>
              <Input
                id="member-zip"
                value={formData.memberZip || ''}
                onChange={(e) => updateFormData('memberZip', e.target.value)}
                placeholder="Enter your ZIP code"
                maxLength={10}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="member-phone">Phone Number *</Label>
              <Input
                id="member-phone"
                type="tel"
                value={formData.memberPhone || ''}
                onChange={(e) => updateFormData('memberPhone', e.target.value)}
                placeholder="Enter your phone number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="member-email">Email Address *</Label>
              <Input
                id="member-email"
                type="email"
                value={formData.memberEmail || ''}
                onChange={(e) => updateFormData('memberEmail', e.target.value)}
                placeholder="Enter your email address"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Employment Status *</Label>
              <Select value={formData.employmentStatus} onValueChange={(value) => updateFormData('employmentStatus', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select employment status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="employed">Employed</SelectItem>
                  <SelectItem value="unemployed">Unemployed</SelectItem>
                  <SelectItem value="retired">Retired</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="disabled">Disabled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {(formData.employmentStatus === 'employed') && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="employer">Employer</Label>
                  <Input
                    id="employer"
                    value={formData.employer || ''}
                    onChange={(e) => updateFormData('employer', e.target.value)}
                    placeholder="Enter your employer name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="job-title">Job Title</Label>
                  <Input
                    id="job-title"
                    value={formData.jobTitle || ''}
                    onChange={(e) => updateFormData('jobTitle', e.target.value)}
                    placeholder="Enter your job title"
                  />
                </div>
              </>
            )}
            <div className="space-y-2">
              <Label htmlFor="medical-provider">Primary Medical Provider *</Label>
              <Input
                id="medical-provider"
                value={formData.medicalProvider || ''}
                onChange={(e) => updateFormData('medicalProvider', e.target.value)}
                placeholder="Enter your doctor or clinic name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="medical-provider-phone">Medical Provider Phone *</Label>
              <Input
                id="medical-provider-phone"
                type="tel"
                value={formData.medicalProviderPhone || ''}
                onChange={(e) => updateFormData('medicalProviderPhone', e.target.value)}
                placeholder="Enter medical provider phone number"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="detailed-description">Detailed Description of Condition *</Label>
              <Textarea
                id="detailed-description"
                value={formData.detailedDescription || ''}
                onChange={(e) => updateFormData('detailedDescription', e.target.value)}
                placeholder="Provide a detailed description of your condition or injury..."
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="current-symptoms">Current Symptoms *</Label>
              <Textarea
                id="current-symptoms"
                value={formData.currentSymptoms || ''}
                onChange={(e) => updateFormData('currentSymptoms', e.target.value)}
                placeholder="Describe your current symptoms..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="limitations">Physical or Mental Limitations *</Label>
              <Textarea
                id="limitations"
                value={formData.limitations || ''}
                onChange={(e) => updateFormData('limitations', e.target.value)}
                placeholder="Describe how your condition limits your daily activities..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="previous-treatment">Previous Treatment History *</Label>
              <Textarea
                id="previous-treatment"
                value={formData.previousTreatment || ''}
                onChange={(e) => updateFormData('previousTreatment', e.target.value)}
                placeholder="Describe any previous treatments, medications, or therapies..."
                rows={3}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const stepTitles = [
    'Contact Information',
    'Employment & Medical',
    'Condition Details'
  ];

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <div className="mb-8">
        <Button variant="ghost" onClick={onCancel} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-3xl font-bold text-foreground mb-2">Complete Your Claim</h1>
        <p className="text-muted-foreground">Step {currentStep} of {totalSteps}: {stepTitles[currentStep - 1]}</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Claim Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm space-y-1">
            <p><strong>Member:</strong> {claim.sponsor.memberFirstName} {claim.sponsor.memberLastName}</p>
            <p><strong>Claim Type:</strong> {claim.sponsor.claimType}</p>
            <p><strong>Sponsor:</strong> {claim.sponsor.sponsorName}</p>
            <p><strong>Incident Date:</strong> {new Date(claim.sponsor.incidentDate).toLocaleDateString()}</p>
          </div>
        </CardContent>
      </Card>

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
            {currentStep === 1 && "Please provide your current contact information"}
            {currentStep === 2 && "Tell us about your employment and medical provider"}
            {currentStep === 3 && "Provide detailed information about your condition"}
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
                Submit Complete Claim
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