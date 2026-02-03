'use client';

import React from "react"

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Hospital, ArrowLeft, CheckCircle2, Clock } from 'lucide-react';

type FormStep = 'form' | 'confirmation';

export default function AppointmentPage() {
  const [step, setStep] = useState<FormStep>('form');
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    mobileNumber: '',
    department: '',
    doctor: '',
    visitType: 'normal',
  });
  const [generatedToken, setGeneratedToken] = useState<string>('');

  const departments = [
    { id: 'general', name: 'General Medicine', doctors: ['Dr. Rajesh Kumar', 'Dr. Priya Sharma'] },
    { id: 'ent', name: 'ENT (Ear, Nose & Throat)', doctors: ['Dr. Amit Patel', 'Dr. Sneha Gupta'] },
    { id: 'cardiology', name: 'Cardiology', doctors: ['Dr. Vikram Singh', 'Dr. Neha Verma'] },
    { id: 'pediatrics', name: 'Pediatrics', doctors: ['Dr. Anjali Desai', 'Dr. Rohan Chopra'] },
  ];

  const doctors = departments.find((d) => d.id === formData.department)?.doctors || [];

  const visitTypeLabel = {
    normal: 'Normal Checkup',
    priority: 'Priority Visit',
    emergency: 'Emergency',
  };

  const waitTimeEstimate = {
    normal: '45 mins',
    priority: '15 mins',
    emergency: '5 mins',
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate mock token number
    const token = `TOKEN-${Date.now().toString().slice(-6)}`;
    setGeneratedToken(token);
    setStep('confirmation');
  };

  const resetForm = () => {
    setFormData({
      patientName: '',
      age: '',
      mobileNumber: '',
      department: '',
      doctor: '',
      visitType: 'normal',
    });
    setGeneratedToken('');
    setStep('form');
  };

  if (step === 'confirmation') {
    return (
      <main className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-border bg-white">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Hospital className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-foreground">RK Hospital</span>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Confirmation */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Appointment Confirmed!</h1>
              <p className="text-muted-foreground">Your token has been generated successfully</p>
            </div>

            <Card className="border-2 border-green-100 bg-green-50 mb-8">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl text-center text-foreground">{generatedToken}</CardTitle>
                <CardDescription className="text-center text-sm">Your Queue Token</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg bg-white p-4 border border-border">
                    <Label className="text-xs text-muted-foreground">Patient Name</Label>
                    <p className="text-lg font-semibold text-foreground">{formData.patientName}</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border border-border">
                    <Label className="text-xs text-muted-foreground">Age</Label>
                    <p className="text-lg font-semibold text-foreground">{formData.age} years</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border border-border">
                    <Label className="text-xs text-muted-foreground">Department</Label>
                    <p className="text-lg font-semibold text-foreground">
                      {departments.find((d) => d.id === formData.department)?.name}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border border-border">
                    <Label className="text-xs text-muted-foreground">Doctor</Label>
                    <p className="text-lg font-semibold text-foreground">{formData.doctor}</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border border-border">
                    <Label className="text-xs text-muted-foreground">Visit Type</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className="bg-primary text-white">
                        {visitTypeLabel[formData.visitType as keyof typeof visitTypeLabel]}
                      </Badge>
                    </div>
                  </div>
                  <div className="rounded-lg bg-white p-4 border border-border">
                    <Label className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-4 w-4" /> Estimated Wait
                    </Label>
                    <p className="text-lg font-semibold text-foreground">
                      {waitTimeEstimate[formData.visitType as keyof typeof waitTimeEstimate]}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
                  <p className="text-sm text-foreground">
                    Please arrive 10 minutes before your scheduled time. Keep your token number handy for check-in.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/queue" className="flex-1">
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-base h-12">
                  Check Live Queue
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                onClick={resetForm}
                className="flex-1 text-base h-12 bg-transparent"
              >
                Book Another
              </Button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Hospital className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-foreground">RK Hospital</span>
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Form Section */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <Card>
            <CardHeader className="bg-blue-50 border-b border-border">
              <CardTitle className="text-2xl">Book Your Appointment</CardTitle>
              <CardDescription>Fill in your details to book an appointment with our doctors</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Patient Name */}
                <div className="space-y-2">
                  <Label htmlFor="patientName" className="text-base font-semibold">
                    Patient Name
                  </Label>
                  <Input
                    id="patientName"
                    name="patientName"
                    placeholder="Enter full name"
                    value={formData.patientName}
                    onChange={handleInputChange}
                    className="h-11 text-base"
                    required
                  />
                </div>

                {/* Age */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-base font-semibold">
                      Age
                    </Label>
                    <Input
                      id="age"
                      name="age"
                      type="number"
                      placeholder="Enter age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="h-11 text-base"
                      required
                    />
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-2">
                    <Label htmlFor="mobileNumber" className="text-base font-semibold">
                      Mobile Number
                    </Label>
                    <Input
                      id="mobileNumber"
                      name="mobileNumber"
                      placeholder="Enter mobile number"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      className="h-11 text-base"
                      required
                    />
                  </div>
                </div>

                {/* Department */}
                <div className="space-y-2">
                  <Label htmlFor="department" className="text-base font-semibold">
                    Select Department
                  </Label>
                  <Select value={formData.department} onValueChange={(value) => setFormData((prev) => ({ ...prev, department: value, doctor: '' }))}>
                    <SelectTrigger id="department" className="h-11 text-base">
                      <SelectValue placeholder="Choose a department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Doctor */}
                {formData.department && (
                  <div className="space-y-2">
                    <Label htmlFor="doctor" className="text-base font-semibold">
                      Select Doctor
                    </Label>
                    <Select value={formData.doctor} onValueChange={(value) => setFormData((prev) => ({ ...prev, doctor: value }))}>
                      <SelectTrigger id="doctor" className="h-11 text-base">
                        <SelectValue placeholder="Choose a doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors.map((doctor) => (
                          <SelectItem key={doctor} value={doctor}>
                            {doctor}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Visit Type */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">Type of Visit</Label>
                  <RadioGroup value={formData.visitType} onValueChange={(value) => setFormData((prev) => ({ ...prev, visitType: value }))}>
                    <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-muted/30 cursor-pointer">
                      <RadioGroupItem value="normal" id="normal" />
                      <Label htmlFor="normal" className="flex-1 cursor-pointer">
                        <div className="font-semibold text-foreground">Normal Checkup</div>
                        <div className="text-sm text-muted-foreground">Regular appointment - Est. 45 mins</div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-muted/30 cursor-pointer">
                      <RadioGroupItem value="priority" id="priority" />
                      <Label htmlFor="priority" className="flex-1 cursor-pointer">
                        <div className="font-semibold text-foreground">Priority Visit</div>
                        <div className="text-sm text-muted-foreground">Urgent appointment - Est. 15 mins</div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-muted/30 cursor-pointer">
                      <RadioGroupItem value="emergency" id="emergency" />
                      <Label htmlFor="emergency" className="flex-1 cursor-pointer">
                        <div className="font-semibold text-foreground">Emergency</div>
                        <div className="text-sm text-muted-foreground">Immediate attention - Est. 5 mins</div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-white text-base h-12 mt-8"
                  disabled={!formData.patientName || !formData.age || !formData.mobileNumber || !formData.department || !formData.doctor}
                >
                  Generate Token
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
