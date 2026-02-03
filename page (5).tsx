'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Hospital, ArrowLeft, RefreshCw, TrendingUp, AlertTriangle, Clock, CheckCircle2, XCircle, Bell } from 'lucide-react';

interface QueueToken {
  token: string;
  position: number;
  type: 'normal' | 'priority' | 'emergency';
  status: 'waiting' | 'serving' | 'no-show' | 'completed';
  patientName: string;
  doctorName?: string;
  graceTimeRemaining?: number;
  checkedIn?: boolean;
}

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'success';
  timestamp: Date;
}

const GRACE_TIME_SECONDS = 300; // 5 minutes

export default function QueuePage() {
  const [currentlyServing, setCurrentlyServing] = useState<QueueToken>({
    token: 'TOKEN-001234',
    position: 0,
    type: 'normal',
    status: 'serving',
    patientName: 'John Doe',
    graceTimeRemaining: GRACE_TIME_SECONDS,
    checkedIn: true,
  });

  const [allWaitingTokens] = useState<QueueToken[]>([
    {
      token: 'TOKEN-001235',
      position: 1,
      type: 'normal',
      status: 'waiting',
      patientName: 'Sarah Williams',
      graceTimeRemaining: GRACE_TIME_SECONDS,
      checkedIn: false,
    },
    {
      token: 'TOKEN-001236',
      position: 2,
      type: 'priority',
      status: 'waiting',
      patientName: 'Michael Brown',
      graceTimeRemaining: GRACE_TIME_SECONDS,
      checkedIn: false,
    },
    {
      token: 'TOKEN-001237',
      position: 3,
      type: 'normal',
      status: 'waiting',
      patientName: 'Emma Davis',
      graceTimeRemaining: GRACE_TIME_SECONDS,
      checkedIn: false,
    },
    {
      token: 'TOKEN-001238',
      position: 4,
      type: 'emergency',
      status: 'waiting',
      patientName: 'David Wilson',
      graceTimeRemaining: GRACE_TIME_SECONDS,
      checkedIn: false,
    },
  ]);

  // Prioritize queue: emergency first, then priority, then normal
  const prioritizedTokens = [...allWaitingTokens].sort((a, b) => {
    const typeOrder = { emergency: 0, priority: 1, normal: 2 };
    return typeOrder[a.type] - typeOrder[b.type];
  });

  // Get next 3 tokens with updated positions
  const [nextTokens] = useState<QueueToken[]>(
    prioritizedTokens.slice(0, 3).map((token, index) => ({
      ...token,
      position: index + 1,
    }))
  );

  const [refreshing, setRefreshing] = useState(false);
  const [averageWaitTime, setAverageWaitTime] = useState('18 minutes');
  const [queueStatus, setQueueStatus] = useState<'running' | 'delayed'>('running');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [completedTokens, setCompletedTokens] = useState<QueueToken[]>([]);
  const [noShowTokens, setNoShowTokens] = useState<QueueToken[]>([]);

  // Grace time countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentlyServing((prev) => {
        if (prev.status === 'serving' && !prev.checkedIn && prev.graceTimeRemaining !== undefined && prev.graceTimeRemaining > 0) {
          const newTime = prev.graceTimeRemaining - 1;
          if (newTime === 0) {
            // Auto mark as no-show
            const noShowToken = { ...prev, status: 'no-show' as const };
            setNoShowTokens((prev) => [...prev, noShowToken]);
            addNotification(`${prev.token} marked as No-Show due to grace period expiry`, 'warning');
            // Move to next token
            handleNextToken();
            return prev;
          }
          return { ...prev, graceTimeRemaining: newTime };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const addNotification = (message: string, type: 'info' | 'warning' | 'success' = 'info') => {
    const id = String(Date.now());
    const newNotif: Notification = { id, message, type, timestamp: new Date() };
    setNotifications((prev) => [newNotif, ...prev].slice(0, 5));
  };

  const handleNextToken = () => {
    if (nextTokens.length > 0) {
      const next = nextTokens[0];
      setCompletedTokens((prev) => [...prev, currentlyServing]);
      setCurrentlyServing({ ...next, graceTimeRemaining: GRACE_TIME_SECONDS, checkedIn: false });
      addNotification(`Now serving: ${next.token}`, 'success');
    }
  };

  const handleCheckIn = () => {
    setCurrentlyServing((prev) => ({ ...prev, checkedIn: true }));
    addNotification(`${currentlyServing.token} checked in successfully`, 'success');
  };

  const handleRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      // Randomly change status between running and delayed
      setQueueStatus(Math.random() > 0.5 ? 'running' : 'delayed');
    }, 500);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'emergency':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'priority':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'serving':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'completed':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'no-show':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'emergency':
        return 'Emergency';
      case 'priority':
        return 'Priority';
      default:
        return 'Normal';
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Hospital className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-foreground">RK Hospital</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={refreshing}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </Button>
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Queue Status Section */}
      <section className="py-8 sm:py-12 bg-gradient-to-b from-blue-50 to-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Status Overview */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Live Queue Status</h1>
                <p className="text-muted-foreground">Real-time updates for General Medicine Department</p>
              </div>
              <div className="flex items-center gap-2">
                {queueStatus === 'running' ? (
                  <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-700 font-semibold text-sm">Queue Running</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
                    <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-red-700 font-semibold text-sm">Queue Delayed</span>
                  </div>
                )}
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="bg-white">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Currently Serving</p>
                    <p className="text-3xl font-bold text-primary">{currentlyServing.token}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">People Waiting</p>
                    <p className="text-3xl font-bold text-accent">{nextTokens.length}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Average Wait Time</p>
                    <p className="text-3xl font-bold text-secondary">{averageWaitTime}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Currently Serving */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-foreground mb-4">Currently Serving</h2>
            <Card className="border-2 border-green-200 bg-green-50">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">Token Number</p>
                      <p className="text-4xl font-bold text-foreground">{currentlyServing.token}</p>
                      <p className="text-sm text-muted-foreground mt-2">{currentlyServing.patientName}</p>
                    </div>
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white border-2 border-green-300">
                      <span className="text-2xl text-green-600">✓</span>
                    </div>
                  </div>

                  {!currentlyServing.checkedIn && (
                    <div className="space-y-3">
                      <Alert className="border-yellow-300 bg-yellow-50">
                        <Clock className="h-4 w-4 text-yellow-600" />
                        <AlertTitle className="text-yellow-900">Grace Period Active</AlertTitle>
                        <AlertDescription className="text-yellow-800 mt-2">
                          <p className="font-semibold">Time Remaining: {formatTime(currentlyServing.graceTimeRemaining || 0)}</p>
                          <p className="text-sm mt-1">Please report within the grace period or your token will be skipped.</p>
                        </AlertDescription>
                      </Alert>
                      <Button onClick={handleCheckIn} className="w-full bg-green-600 hover:bg-green-700 text-white h-10 text-base font-semibold">
                        Check In Now
                      </Button>
                    </div>
                  )}

                  {currentlyServing.checkedIn && (
                    <div className="text-center">
                      <p className="text-sm text-green-700 font-semibold">Patient Checked In</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notifications */}
          {notifications.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Recent Notifications
              </h2>
              <div className="space-y-2">
                {notifications.map((notif) => (
                  <Alert key={notif.id} className={
                    notif.type === 'success' ? 'bg-green-50 border-green-200' :
                    notif.type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                    'bg-blue-50 border-blue-200'
                  }>
                    <AlertDescription className={
                      notif.type === 'success' ? 'text-green-800' :
                      notif.type === 'warning' ? 'text-yellow-800' :
                      'text-blue-800'
                    }>
                      {notif.message}
                    </AlertDescription>
                  </Alert>
                ))}
              </div>
            </div>
          )}

          {/* No-Show Tokens */}
          {noShowTokens.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-600" />
                No-Show Tokens
              </h2>
              <div className="space-y-3">
                {noShowTokens.map((token) => (
                  <Card key={token.token} className="border-red-200 bg-red-50">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                            <XCircle className="h-6 w-6 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-foreground">{token.token}</p>
                            <p className="text-sm text-muted-foreground">{token.patientName}</p>
                          </div>
                        </div>
                        <Badge className="bg-red-100 text-red-700 border-red-200 border">
                          No-Show
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Next 3 Tokens */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Next 3 Tokens</h2>
            <div className="space-y-3">
              {nextTokens.map((token, index) => (
                <Card key={token.token} className="border border-border hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted font-semibold text-foreground">
                          {token.position}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{token.token}</p>
                          <p className="text-sm text-muted-foreground">{token.patientName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`border ${getTypeColor(token.type)}`}>
                          {getTypeLabel(token.type)}
                        </Badge>
                        <div className="text-right hidden sm:block">
                          <p className="text-xs text-muted-foreground">Est. Wait</p>
                          <p className="font-semibold text-foreground">
                            {token.position * 15} mins
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-12 rounded-lg bg-blue-50 border border-blue-200 p-6">
            <div className="flex gap-3">
              <TrendingUp className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Queue Information</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Emergency cases are served immediately</li>
                  <li>• Priority patients are served before normal cases</li>
                  <li>• Patients have 5 minutes to check in (grace period)</li>
                  <li>• Failure to check in results in automatic No-Show status</li>
                  <li>• Click Refresh to get the latest queue status</li>
                  <li>• Average wait times are estimates based on current queue</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Book Your Appointment?</h2>
          <Link href="/appointment">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-base h-12 px-8">
              Book Now
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
