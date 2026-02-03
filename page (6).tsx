import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Hospital, Clock, Users, Stethoscope } from 'lucide-react';

export default function Home() {
  const departments = [
    {
      id: 1,
      name: 'General Medicine',
      description: 'General health checkups and consultations',
      icon: Stethoscope,
      color: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      id: 2,
      name: 'ENT (Ear, Nose & Throat)',
      description: 'Specialized ear, nose, and throat care',
      icon: Hospital,
      color: 'bg-teal-50',
      borderColor: 'border-teal-200',
    },
    {
      id: 3,
      name: 'Cardiology',
      description: 'Heart and cardiovascular health services',
      icon: Users,
      color: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
    },
    {
      id: 4,
      name: 'Pediatrics',
      description: 'Specialized care for children and infants',
      icon: Clock,
      color: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Hospital className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-foreground">RK Hospital</span>
              <span className="text-xs text-muted-foreground">Smart Queue System</span>
            </div>
          </div>
          <nav className="hidden gap-6 md:flex">
            <Link href="/queue" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Live Queue
            </Link>
            <Link href="/dashboard" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Admin
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-blue-50 to-white py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Smart Queue Management System
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Skip the waiting room hassles. Book your appointment online and get real-time queue updates. 
            Efficient healthcare starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointment">
              <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8 bg-primary hover:bg-primary/90">
                Book Appointment
              </Button>
            </Link>
            <Link href="/queue">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 px-8 bg-transparent">
                Check Live Queue
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2">Our Departments</h2>
            <p className="text-muted-foreground">Choose your department to book an appointment</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map((dept) => {
              const IconComponent = dept.icon;
              return (
                <Card
                  key={dept.id}
                  className={`${dept.color} border-2 ${dept.borderColor} cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white border border-border">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="mt-4 text-lg text-foreground">{dept.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{dept.description}</p>
                    <Link href={`/appointment?dept=${dept.id}`}>
                      <Button variant="ghost" className="w-full justify-start text-primary hover:text-primary/90 hover:bg-white/50">
                        Select →
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-white p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Real-Time Queue</h3>
              <p className="text-sm text-muted-foreground">
                Track your position in the queue and get live updates on wait times.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-white p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <Hospital className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Easy Booking</h3>
              <p className="text-sm text-muted-foreground">
                Book appointments with your preferred doctor in just a few clicks.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-white p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Priority Care</h3>
              <p className="text-sm text-muted-foreground">
                Special priority options available for emergency and urgent cases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 RK Hospital Smart Queue System. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
